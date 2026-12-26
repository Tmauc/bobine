import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { SITE_CONFIG } from "../../src/config/site";

test("the agents page is accessible and fits the screen", async ({ page }) => {
  await page.goto("/agents", { waitUntil: "load" });
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute(
    "href",
    "/agents.md",
  );
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(overflow).toBe(false);
  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
});

test("serves Markdown twins, llms.txt and the read-only API", async ({ request }) => {
  const files = [
    ["/llms.txt", "text/plain"],
    ["/montage/llms-full.txt", "text/plain"],
    ["/index.md", "text/markdown"],
    ["/montage.md", "text/markdown"],
    ["/montage/penser-comme-un-monteur.md", "text/markdown"],
    ["/effets/halo-lumineux-sur-hautes-lumieres.md", "text/markdown"],
    ["/agents/fonctions-resolve.md", "text/markdown"],
    ["/api/v1/index.json", "application/json"],
    ["/api/v1/effects.json", "application/json"],
    ["/api/v1/openapi.json", "application/json"],
    ["/api/v1/schemas/effects.json", "application/schema+json"],
    ["/.well-known/api-catalog", "application/linkset+json"],
  ] as const;
  for (const [path, type] of files) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toContain(type);
  }
  const index = (await (await request.get("/api/v1/index.json")).json()) as {
    collections: { url: string; count: number }[];
  };
  for (const { url, count } of index.collections) {
    const response = await request.get(url.replace(SITE_CONFIG.defaultSiteUrl, ""));
    expect(((await response.json()) as { items: unknown[] }).items).toHaveLength(count);
  }
});

test("answers MCP calls on /mcp and refuses other origins and methods", async ({ request }) => {
  const rpc = { jsonrpc: "2.0", id: 1, method: "tools/call" };
  const params = { name: "get_resolve_feature", arguments: { name: "Voice Isolation" } };
  const response = await request.post("/mcp", { data: { ...rpc, params } });
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain("studio");
  expect((await request.get("/mcp")).status()).toBe(405);
  const foreign = await request.post("/mcp", {
    headers: { origin: "https://elsewhere.test" },
    data: { ...rpc, params },
  });
  expect(foreign.status()).toBe(403);
  for (const path of ["/mcp/server-card", "/.well-known/ai-catalog.json"])
    expect((await request.get(path)).status(), path).toBe(200);
});

test("serves the skills, one by one and as archives matching the published digest", async ({
  request,
}) => {
  const index = (await (await request.get("/.well-known/agent-skills/index.json")).json()) as {
    skills: { name: string; url: string; digest: string }[];
  };
  expect(index.skills).toHaveLength(8);
  for (const { name, url, digest } of index.skills.slice(0, 2)) {
    const archive = await request.get(url.replace(SITE_CONFIG.defaultSiteUrl, ""));
    expect(
      "sha256:" +
        createHash("sha256")
          .update(await archive.body())
          .digest("hex"),
    ).toBe(digest);
    for (const path of [`/skills/${name}/SKILL.md`, `/skills/${name}.tar.gz`])
      expect((await request.get(path)).status(), path).toBe(200);
  }
});
