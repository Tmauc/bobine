import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";
export const prerender = true;

export const GET: APIRoute = () => {
  const origin = SITE_CONFIG.defaultSiteUrl;
  const body = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/admin/\nDisallow: /api/t\n\nSitemap: ${origin}/sitemap.xml\n`;
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
