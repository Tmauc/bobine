import { expect, test } from "@playwright/test";
import { SITE_CONFIG } from "../../src/config/site";

test("follows a route from step to step and ticks a chapter from its end", async ({ page }) => {
  await page.goto("/parcours");
  await page
    .getByRole("link", { name: /Mon premier vlog/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parcours\/premier-vlog$/);
  // The order comes from the page: chapters get added to a route over time.
  const titles = page.locator(".route-list h3 a");
  const total = String(await titles.count());
  const [first = "", second = ""] = await titles.allTextContents();
  const href = (await titles.first().getAttribute("href")) ?? "";
  await titles.first().click();
  const bar = page.getByRole("navigation", { name: "Parcours Mon premier vlog" });
  await expect(bar).toContainText(`Étape 1 sur ${total}`);
  await expect(page.locator("main h1")).toHaveText(first);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    SITE_CONFIG.defaultSiteUrl + href.replace(/\?.*/, ""),
  );
  await page.getByRole("checkbox", { name: /^Lu/ }).check();
  await expect(page.locator(".next-chapter:visible")).toHaveCount(1);
  await page.locator(".next-chapter:visible").click();
  await expect(bar).toContainText(`Étape 2 sur ${total}`);
  await expect(page.locator("main h1")).toHaveText(second);
  await expect(page.getByRole("checkbox", { name: /^Lu/ })).not.toBeChecked();
  await bar.getByRole("link").click();
  await expect(page.locator("#route-count")).toHaveText(`1 sur ${total} chapitres lus`);
});

test("keeps the guide order when no route is open", async ({ page }) => {
  await page.goto("/montage/couverture-d-une-scene");
  await expect(page.locator(".route-bar:visible")).toHaveCount(0);
  await expect(page.locator(".next-chapter:visible")).toContainText("Chapitre suivant");
});
