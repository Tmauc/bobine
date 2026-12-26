import type { APIRoute } from "astro";
import { retryAfter } from "../../lib/agents/mcp/limit";
import { handleMcp } from "../../lib/agents/mcp/server";
import { failure, RpcError } from "../../lib/agents/mcp/rpc";
import { readServerEnv } from "../../lib/server/env";
import { readPublished } from "../../lib/server/published";
export const prerender = false;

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

  return handleMcp(request, (path) => readPublished(path, url));
};

export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
