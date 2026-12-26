import { env } from "cloudflare:workers";
import type { APIRoute } from "astro";
import { retryAfter } from "../../lib/agents/mcp/limit";
import { handleMcp } from "../../lib/agents/mcp/server";
import { failure, RpcError } from "../../lib/agents/mcp/rpc";
import { readServerEnv } from "../../lib/server/env";
export const prerender = false;

interface Assets {
  fetch: (url: URL) => Promise<Response>;
}

const bindings: Record<string, unknown> = env;

export const POST: APIRoute = async ({ request, url }) => {
  // DNS rebinding guard required by the MCP transport. Agents send no Origin at all.
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin)
    return failure(undefined, new RpcError(-32600, "Origin not allowed", 403));

  const wait = await retryAfter(request, readServerEnv().RATE_LIMIT_SECRET, import.meta.env.DEV);
  if (wait > 0) {
    const response = failure(undefined, new RpcError(-32600, "Too many requests", 429));
    response.headers.set("Retry-After", String(wait));
    return response;
  }

  return handleMcp(request, async (path) => {
    const target = new URL(path, url);
    // The dev server has no built assets: it renders the same files on demand.
    const response = await (import.meta.env.DEV
      ? fetch(target)
      : (bindings.ASSETS as Assets).fetch(target));
    return response.ok ? response.text() : null;
  });
};

export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
