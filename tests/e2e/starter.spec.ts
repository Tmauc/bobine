import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { SITE_CONFIG } from "../../src/config/site";

const chapter = "/montage/penser-comme-un-monteur";
const effect = "/effets/halo-lumineux-sur-hautes-lumieres";
const PUBLIC_ROUTES = [
  "/",
  "/montage",
  chapter,
  "/etalonnage",
  "/etalonnage/lire-les-scopes",
  "/effets",
  effect,
  "/glossaire",
  "/glossaire/a-roll",
  "/createurs",
  "/createurs/chloe-tavel",
  "/ressources",
  "/sources",
  "/credits",
  "/mentions-legales",
  "/confidentialite",
  "/droits",
];
test.describe(`${SITE_CONFIG.name} E2E, i18n, security & WCAG 2.2 AA`, () => {
  for (const route of PUBLIC_ROUTES) {
    test(`renders ${route} with 0 WCAG 2.2 AA violations and no horizontal overflow`, async ({
      page,
    }) => {
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status()).toBe(200);

      await expect(page.locator("html")).toHaveAttribute("lang", "fr");
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        SITE_CONFIG.defaultSiteUrl + route,
      );
      await expect(page.locator("main h1")).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow).toBe(false);

      const axeResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(axeResults.violations).toEqual([]);
    });
  }

  test("serves only French public routes and gates admin", async ({ request }) => {
    for (const path of ["/en", "/fr", "/legal", "/privacy"]) {
      expect((await request.get(path)).status()).toBe(404);
    }
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    for (const path of PUBLIC_ROUTES)
      expect(xml).toContain("<loc>" + SITE_CONFIG.defaultSiteUrl + path + "</loc>");
    expect(xml).not.toContain("/admin");
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap:");

    const notFound = await request.get("/does-not-exist");
    expect(notFound.status()).toBe(404);

    // Astro serves a page at its .html address too.
    for (const path of ["/admin", "/admin.html", "/admin/", "/admin/index.html", "/%61dmin.html"]) {
      const adminPage = await request.get(path, { maxRedirects: 0 });
      expect(adminPage.status(), path).toBe(302);
      expect(adminPage.headers().location).toContain("/admin/login");
    }

    const adminApi = await request.get("/api/admin/i18n", { maxRedirects: 0 });
    expect(adminApi.status()).toBe(401);
  });

  for (const [path, host] of [
    [chapter, "www.youtube-nocookie.com"],
    [effect, "www.tiktok.com"],
  ] as const) {
    test("loads " + host + " only on explicit activation", async ({ page, context, baseURL }) => {
      const external: string[] = [];
      page.on("request", (request) => {
        if (new URL(request.url()).origin !== baseURL) external.push(request.url());
      });
      await page.goto(path);
      await expect(page.locator("iframe")).toHaveCount(0);
      expect(external).toEqual([]);
      await context.setOffline(true);
      await page.locator("button[data-player]").first().click();
      const src = await page.locator("iframe").getAttribute("src");
      expect(new URL(src ?? "").hostname).toBe(host);
    });
  }

  test("combines and resets effect filters", async ({ page }) => {
    await page.goto("/effets");
    const rows = page.locator("#effects li:visible");
    const count = await rows.count();
    await page.locator('select[name="difficulty"]').selectOption("3");
    expect(await rows.count()).toBeGreaterThan(0);
    expect(await rows.count()).toBeLessThan(count);
    await page.getByRole("button", { name: "Réinitialiser" }).click();
    await expect(rows).toHaveCount(count);
    await page.locator('select[name="studio"]').selectOption("true");
    expect(await rows.count()).toBeGreaterThan(0);
    await expect(page.locator('#effects li[data-studio="false"]:visible')).toHaveCount(0);
    await page.locator('select[name="studio"]').selectOption("false");
    await expect(page.locator('#effects li[data-studio="true"]:visible')).toHaveCount(0);
  });

  test("renders /admin/login with 0 WCAG 2.2 AA violations", async ({ page }) => {
    const response = await page.goto("/admin/login", { waitUntil: "load" });
    expect(response?.status()).toBe(200);
    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
