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
