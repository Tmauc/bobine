import { env as workerEnv } from "cloudflare:workers";
import { SITE_CONFIG } from "../../config/site";
import type { AdminAuthEnv } from "../auth/adminAuth";
import type { D1DatabaseLike } from "../db/d1Driver";

export interface AppServerEnv extends AdminAuthEnv {
  readonly DB?: D1DatabaseLike;
  readonly SITE_URL?: string;
  readonly RATE_LIMIT_SECRET?: string;
}

function readString(source: Record<string, unknown>, key: string): string | undefined {
  const val = source[key];
  return typeof val === "string" && val.trim().length > 0 ? val.trim() : undefined;
}

function parseSafeOrigin(candidate: string | undefined): string | null {
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if ((parsed.protocol === "https:" || parsed.protocol === "http:") && !parsed.username) {
      return parsed.origin;
    }
  } catch {
    return null;
  }
  return null;
}

export function normalizeSiteOrigin(raw: string | undefined, fallbackOrigin?: string): string {
  return (
    parseSafeOrigin(raw) ??
    parseSafeOrigin(fallbackOrigin) ??
    parseSafeOrigin(SITE_CONFIG.defaultSiteUrl) ??
    SITE_CONFIG.defaultSiteUrl
  );
}

export function readServerEnv(): AppServerEnv {
  const runtimeEnv: Record<string, unknown> = workerEnv;
  const isProd = import.meta.env.PROD;
  const pick = (key: string): string | undefined => readString(runtimeEnv, key);

  return {
    DB: runtimeEnv.DB as D1DatabaseLike | undefined,
    SITE_URL: pick("SITE_URL"),
    ADMIN_PASSWORD_HASH: pick("ADMIN_PASSWORD_HASH"),
    ADMIN_SESSION_SECRET: pick("ADMIN_SESSION_SECRET"),
    ADMIN_SESSION_VERSION: pick("ADMIN_SESSION_VERSION") ?? "1",
    CF_ACCESS_TEAM_DOMAIN: pick("CF_ACCESS_TEAM_DOMAIN"),
    CF_ACCESS_AUD: pick("CF_ACCESS_AUD"),
    RATE_LIMIT_SECRET: pick("RATE_LIMIT_SECRET") ?? (isProd ? undefined : `${SITE_CONFIG.id}-dev`),
  };
}
