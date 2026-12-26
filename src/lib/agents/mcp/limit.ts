import { Effect } from "effect";
import { checkSlidingRateLimit } from "../../db/rateLimitRepo";
import { runDb } from "../../db/runtime";
import { extractTrustedIp, hashDailyIdentifier } from "../../security/requestGuard";

/** Seconds to wait when this address called too often, else 0. Fails open: the data is public. */
export async function retryAfter(request: Request, secret: string | undefined, isDev: boolean) {
  if (!secret) {
    console.warn("RATE_LIMIT_SECRET is not set; MCP requests are not limited");
    return 0;
  }
  try {
    const ipHash = await hashDailyIdentifier(extractTrustedIp(request, undefined, isDev), secret);
    const result = await runDb(
      checkSlidingRateLimit({ bucket: "mcp", ipHash, windowMs: 60_000, maxHits: 60 }).pipe(
        Effect.map(({ allowed, retryAfterSec }) => (allowed ? 0 : retryAfterSec)),
      ),
    );
    return result;
  } catch (error) {
    console.warn("MCP rate limit unavailable", error);
    return 0;
  }
}
