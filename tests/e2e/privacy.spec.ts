import { expect, test, type Page } from "@playwright/test";

async function visit(page: Page) {
  const beacons: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/t") beacons.push(request.url());
  });
  for (const path of ["/", "/labo", "/parcours/premier-vlog", "/confidentialite"])
    await page.goto(path, { waitUntil: "load" });
  return beacons;
}

test("writes nothing in the browser before the visitor acts", async ({ page, context }) => {
  expect(await visit(page)).not.toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(await context.cookies()).toEqual([]);
});

test("counts nothing under Global Privacy Control", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true });
  });
  expect(await visit(page)).toEqual([]);
});

test("says that settings travel in the address, and never counts them", async ({ page }) => {
  const beacon = page.waitForRequest("**/api/t");
  await page.goto("/labo/rythme?bpm=120&coupes=0.4");
  expect((await beacon).postDataJSON()).toMatchObject({ path: "/labo/rythme" });
  expect((await beacon).postData()).not.toContain("bpm");
  await page.goto("/confidentialite");
  await expect(page.getByRole("heading", { name: "Les réglages dans l’adresse" })).toBeVisible();
  await expect(page.locator("main")).toContainText("jusqu’à 25 heures");
});
