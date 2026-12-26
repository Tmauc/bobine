import { expect, test } from "@playwright/test";

const PATHS = [
  "/",
  "/effets",
  "/recherche?q=trim",
  "/depannage",
  "/labo/etalonneur",
  "/admin/login",
];

test("no script or style of the site is refused by its own policy", async ({ page }) => {
  const refused: string[] = [];
  page.on("console", (message) => {
    if (/Content Security Policy/i.test(message.text())) refused.push(message.text());
  });
  for (const path of PATHS) await page.goto(path, { waitUntil: "load" });
  expect(refused).toEqual([]);
});

test("a script written in a public page does not run", async ({ page }) => {
  await page.goto("/");
  const ran = await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "document.documentElement.dataset.injected = ''";
    document.body.append(script);
    return "injected" in document.documentElement.dataset;
  });
  expect(ran).toBe(false);
});
