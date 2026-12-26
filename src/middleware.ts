import type { APIContext } from "astro";
import { defineMiddleware } from "astro:middleware";
import { isAdminAuthenticated } from "./lib/auth/adminAuth";
import { applySecurityHeaders } from "./lib/security/headers";
import { verifySameOriginMutation } from "./lib/security/requestGuard";
import { readServerEnv } from "./lib/server/env";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/api/admin/login", "/api/admin/logout"]);

interface SecFlags {
  readonly isApi: boolean;
  readonly isAdmin: boolean;
  readonly isHttps: boolean;
}

function finalizeResponse(response: Response, flags: SecFlags): Response {
  const cloned = new Response(response.body, response);
  applySecurityHeaders(cloned.headers, flags);
  return cloned;
}

function buildSafeSameOriginUrl(origin: string, rawPath: string, search: string): URL {
  const normalizedPath = `/${rawPath.replace(/^[/\\]+/, "")}`;
  const target = new URL(origin);
  target.pathname = normalizedPath;
  target.search = search;
  return target;
}

const isAdminRoute = (path: string) =>
  path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/admin/");

async function checkAdminGate(
  { request, url, routePattern }: APIContext,
  flags: SecFlags,
): Promise<Response | null> {
  if (!flags.isAdmin || PUBLIC_ADMIN_PATHS.has(routePattern)) return null;
  const authed = await isAdminAuthenticated(request, readServerEnv(), flags.isHttps);
  if (authed) return null;
  if (flags.isApi) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return Response.redirect(buildSafeSameOriginUrl(url.origin, "/admin/login", ""), 302);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url } = context;
  const flags: SecFlags = {
    isHttps: url.protocol === "https:",
    // /api/v1 is the public read-only dataset: cacheable and indexable like any static file.
    isApi: url.pathname.startsWith("/api/") && !url.pathname.startsWith("/api/v1/"),
    // The address alone is not enough: Astro also serves /admin at /admin.html.
    isAdmin: isAdminRoute(url.pathname) || isAdminRoute(context.routePattern),
  };

  if (flags.isApi && MUTATING_METHODS.has(request.method)) {
    const csrf = verifySameOriginMutation(request, url.origin);
    if (!csrf.ok) {
      return finalizeResponse(Response.json({ error: csrf.error }, { status: csrf.status }), flags);
    }
  }

  const adminDeny = await checkAdminGate(context, flags);
  if (adminDeny) return finalizeResponse(adminDeny, flags);

  try {
    const response = await next();
    return finalizeResponse(response, flags);
  } catch (err) {
    if (context.isPrerendered) throw err;
    console.error("Unhandled request error", err);
    const fallback = flags.isApi
      ? Response.json({ error: "Internal server error" }, { status: 500 })
      : new Response("Internal Server Error", { status: 500 });
    return finalizeResponse(fallback, flags);
  }
});
