import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";
import { CONTENT_SIGNAL } from "../lib/security/headers";
export const prerender = true;

// Training crawlers only. Search and user-triggered agents stay welcome, and so do /api/v1 and /mcp.
const TRAINING_BOTS = ["Google-Extended", "GPTBot", "ClaudeBot"];

export const GET: APIRoute = () => {
  const rules = [
    "User-agent: *",
    "Content-Signal: " + CONTENT_SIGNAL,
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/admin",
    "Disallow: /api/t",
  ];
  const blocked = TRAINING_BOTS.map((bot) => `User-agent: ${bot}\nDisallow: /`);
  const body = [
    rules.join("\n"),
    ...blocked,
    `Sitemap: ${SITE_CONFIG.defaultSiteUrl}/sitemap.xml`,
  ].join("\n\n");
  return new Response(body + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
