import type { APIRoute } from "astro";
import { Effect, Schema } from "effect";
import { SITE_CONFIG } from "../../config/site";
import { recordPageView } from "../../lib/db/analyticsRepo";
import { checkSlidingRateLimit } from "../../lib/db/rateLimitRepo";
import { runDb } from "../../lib/db/runtime";
import {
  extractTrustedIp,
  hashDailyIdentifier,
  readJsonWithLimit,
} from "../../lib/security/requestGuard";
import { readServerEnv } from "../../lib/server/env";
import { readPublished } from "../../lib/server/published";

const BeaconSchema = Schema.Struct({
  path: Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(240)),
  locale: Schema.String.check(Schema.isMinLength(2), Schema.isMaxLength(8)),
  referrer: Schema.optional(Schema.String.check(Schema.isMaxLength(240))),
  deviceType: Schema.Literals(["mobile", "tablet", "desktop"]),
});

let known: Set<string> | undefined;

/** Reads the site map once per instance: loading the content itself costs over 10 ms of CPU. */
async function isPublicPath(path: string, base: URL): Promise<boolean> {
  if (!known) {
    const sitemap = (await readPublished("/sitemap.xml", base)) ?? "";
    const pages = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, page = ""]) =>
      page.slice(SITE_CONFIG.defaultSiteUrl.length),
    );
    if (!pages.length) return false;
    known = new Set(pages);
  }
  return known.has(path);
}

function extractHost(rawUrl: string | undefined): string {
  if (!rawUrl) return "";
  try {
    return new URL(rawUrl).hostname.slice(0, 80);
  } catch {
    return "";
  }
}

export const POST: APIRoute = async ({ request, url, clientAddress }) => {
  const optedOut = ["sec-gpc", "dnt"].some((name) => request.headers.get(name) === "1");
  if (optedOut) return new Response(null, { status: 204 });
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 1024);
  } catch {
    return new Response(null, { status: 204 });
  }
  const decoded = Effect.runSync(
    Effect.result(Schema.decodeUnknownEffect(BeaconSchema)(raw, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Failure") return new Response(null, { status: 204 });

  const body = decoded.success;
  if (body.locale !== "fr" || !(await isPublicPath(body.path, url)))
    return new Response(null, { status: 204 });

  const env = readServerEnv();
  if (!env.RATE_LIMIT_SECRET) {
    console.warn("RATE_LIMIT_SECRET is not set; skipping analytics event");
    return new Response(null, { status: 204 });
  }

  const rawIp = extractTrustedIp(request, clientAddress, import.meta.env.DEV);
  const ipHash = await hashDailyIdentifier(rawIp, env.RATE_LIMIT_SECRET);
  const ua = request.headers.get("user-agent") ?? "";
  const visitorHash = await hashDailyIdentifier(
    `${rawIp}:${ua.slice(0, 64)}`,
    env.RATE_LIMIT_SECRET,
  );

  try {
    await runDb(
      Effect.gen(function* () {
        const rl = yield* checkSlidingRateLimit({
          bucket: "analytics",
          ipHash,
          // A view writes about 14 rows: one address must not use up the 100,000 of the day.
          windowMs: 3_600_000,
          maxHits: 120,
        });
        if (!rl.allowed) return;
        yield* recordPageView({
          path: body.path,
          locale: "fr",
          referrerHost: extractHost(body.referrer),
          deviceType: body.deviceType,
          visitorHash,
        });
      }),
    );
  } catch (err) {
    console.warn("Analytics ingestion failed", err);
  }

  return new Response(null, { status: 204 });
};
