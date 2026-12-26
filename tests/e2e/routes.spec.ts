import { expect, test } from "@playwright/test";
import { SITE_CONFIG } from "../../src/config/site";

test("follows a route from step to step and ticks a chapter from its end", async ({ page }) => {
  await page.goto("/parcours");
  await page
    .getByRole("link", { name: /Mon premier vlog/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parcours\/premier-vlog$/);
  await page.locator(".route-list h3 a").first().click();
  const bar = page.getByRole("navigation", { name: "Parcours Mon premier vlog" });
  await expect(bar).toContainText("Étape 1 sur 12 : Couverture d");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    SITE_CONFIG.defaultSiteUrl + "/montage/couverture-d-une-scene",
  );
  await page.getByRole("checkbox", { name: /^Lu/ }).check();
  await expect(page.locator(".next-chapter:visible")).toHaveCount(1);
  await page.locator(".next-chapter:visible").click();
  await expect(bar).toContainText("Étape 2 sur 12 : Organiser et dérusher");
  await expect(page.getByRole("checkbox", { name: /^Lu/ })).not.toBeChecked();
  await bar.getByRole("link").click();
  await expect(page.locator("#route-count")).toHaveText(/^1 sur 12/);
});

test("keeps the guide order when no route is open", async ({ page }) => {
  await page.goto("/montage/couverture-d-une-scene");
  await expect(page.locator(".route-bar:visible")).toHaveCount(0);
  await expect(page.locator(".next-chapter:visible")).toContainText("Chapitre suivant");
});
