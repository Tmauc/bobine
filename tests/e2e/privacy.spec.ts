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
