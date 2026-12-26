import { expect, test } from "@playwright/test";

test("lights the zone chosen on the plan, from the keyboard too", async ({ page }) => {
  await page.goto("/ecran");
  const zone = page.locator('#color .map-zone[href="#color-scopes"]');
  await zone.focus();
  await zone.press("Enter");
  await expect(page).toHaveURL(/#color-scopes$/);
  await expect(zone).toHaveAttribute("data-on", "");
  await expect(page.locator("#color-scopes")).toBeInViewport();
});

test("runs the exercise to the end and corrects a miss", async ({ page }) => {
  await page.goto("/ecran");
  const map = page.locator("#deliver");
  const ask = map.locator(".screen-ask");
  const zones = map.locator(".map-zone");
  const clean = await map.locator(".zone-list a").allTextContents();
  const spoken = map.locator(".map-spoken").first();
  await map.getByRole("button", { name: /M’exercer/ }).click();
  await expect(zones.first()).toHaveRole("button");
  await expect(spoken).toHaveText("Zone 1, tout en haut");
  const target = async () => {
    const text = (await ask.textContent()) ?? "";
    return clean.findIndex((name) => text.startsWith(`Où est… ? ${name} (`));
  };
  const first = await target();
  await zones.nth((first + 1) % clean.length).press(" ");
  await expect(map.locator(".screen-verdict")).toHaveText(/^Pas là\. Ici, c’est/);
  for (let left = clean.length; left > 0; left--) await zones.nth(await target()).click();
  await expect(ask).toHaveText(
    `Terminé : ${String(clean.length - 1)} sur ${String(clean.length)} du premier coup.`,
  );
  await map.getByRole("button", { name: "Revoir les noms" }).click();
  await expect(spoken).toHaveText(/^1\. /);
});

test("shows only the useful zones inside a chapter", async ({ page }) => {
  await page.goto("/montage/la-page-cut-pour-aller-vite");
  const guide = page.locator(".screen-guide").nth(1);
  await expect(guide.locator("[data-lit]")).toHaveCount(2);
  await expect(guide.locator(".zone-list li")).toHaveCount(2);
  await expect(guide).toContainText("disposition peut varier");
});
