import { Effect } from "effect";
import { SqlDriverTag, type DbError, type SqlStatement } from "./driver";

export interface PageViewInput {
  readonly path: string;
  readonly locale: string;
  readonly referrerHost: string;
  readonly deviceType: "mobile" | "tablet" | "desktop";
  readonly visitorHash: string;
}

export interface AnalyticsBucket {
  readonly label: string;
  readonly count: number;
}

export interface AnalyticsSummary {
  readonly totalViews: number;
  readonly dailyUniqueSum: number;
  readonly byDay: readonly {
    readonly day: string;
    readonly views: number;
    readonly uniques: number;
  }[];
  readonly topPages: readonly AnalyticsBucket[];
  readonly byLocale: readonly AnalyticsBucket[];
  readonly byDevice: readonly AnalyticsBucket[];
  readonly topReferrers: readonly AnalyticsBucket[];
}

function isoDayOffset(daysAgo: number): string {
  const d = new Date(Date.now() - daysAgo * 86_400_000);
  return d.toISOString().slice(0, 10);
}

const BUMP = "ON CONFLICT(day, counter_key) DO UPDATE SET count = count + 1";

/** Counters are updated as views arrive, the raw event only tells apart the visitors of a day. */
export function recordPageView(input: PageViewInput): Effect.Effect<void, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const now = new Date().toISOString();
    const day = now.slice(0, 10);
    const path = input.path.slice(0, 240);
    const locale = input.locale.slice(0, 8);
    const host = input.referrerHost.slice(0, 80);
    const visitor = input.visitorHash.slice(0, 32);
    const counters = [
      "view",
      "path:" + path,
      "locale:" + locale,
      "device:" + input.deviceType,
      "ref:" + (host || "direct"),
    ].map((key): SqlStatement => ({
      sql: `INSERT INTO daily_counters (day, counter_key, count) VALUES (?, ?, 1) ${BUMP}`,
      params: [day, key],
    }));
    yield* driver.batch([
      ...counters,
      {
        sql: `INSERT INTO daily_counters (day, counter_key, count) SELECT ?, 'unique', 1
              WHERE NOT EXISTS (SELECT 1 FROM analytics_events WHERE day = ? AND visitor_hash = ?) ${BUMP}`,
        params: [day, day, visitor],
      },
      {
        sql: `INSERT INTO analytics_events (day, path, locale, referrer_host, device_type, visitor_hash, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        params: [day, path, locale, host, input.deviceType, visitor, now],
      },
    ]);
  });
}

export function getAnalyticsSummary(
  days = 30,
): Effect.Effect<AnalyticsSummary, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const clampedDays = Math.max(1, Math.min(90, days));
    const sinceDay = isoDayOffset(clampedDays - 1);
    const top = (prefix: string, limit: number) =>
      driver
        .query(
          `SELECT substr(counter_key, ${String(prefix.length + 1)}) AS label, SUM(count) AS cnt
           FROM daily_counters WHERE day >= ? AND counter_key LIKE ?
           GROUP BY counter_key ORDER BY cnt DESC LIMIT ${String(limit)}`,
          [sinceDay, prefix + "%"],
        )
        .pipe(
          Effect.map((rows) =>
            rows.map((r) => ({ label: String(r.label ?? ""), count: Number(r.cnt ?? 0) })),
          ),
        );

    const byDayRows = yield* driver.query(
      `SELECT day, SUM(CASE WHEN counter_key = 'view' THEN count ELSE 0 END) AS views,
              SUM(CASE WHEN counter_key = 'unique' THEN count ELSE 0 END) AS uniques
       FROM daily_counters WHERE day >= ? GROUP BY day ORDER BY day ASC`,
      [sinceDay],
    );
    const byDay = byDayRows.map((r) => ({
      day: String(r.day ?? ""),
      views: Number(r.views ?? 0),
      uniques: Number(r.uniques ?? 0),
    }));

    return {
      totalViews: byDay.reduce((sum, d) => sum + d.views, 0),
      dailyUniqueSum: byDay.reduce((sum, d) => sum + d.uniques, 0),
      byDay,
      topPages: yield* top("path:", 8),
      byLocale: yield* top("locale:", 8),
      byDevice: yield* top("device:", 8),
      topReferrers: yield* top("ref:", 8),
    };
  });
}

/** Raw events and rate-limit hits live 24 h, daily counters `retentionDays` dates, today included. */
export function purgeExpiredTelemetry(
  retentionDays = 90,
): Effect.Effect<void, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const cutoffMs = Date.now() - 86_400_000;
    yield* driver.batch([
      { sql: "DELETE FROM rate_limit_hits WHERE hit_at < ?", params: [cutoffMs] },
      {
        sql: "DELETE FROM analytics_events WHERE created_at < ?",
        params: [new Date(cutoffMs).toISOString()],
      },
      {
        sql: "DELETE FROM daily_counters WHERE day < ?",
        params: [isoDayOffset(retentionDays - 1)],
      },
    ]);
  });
}
