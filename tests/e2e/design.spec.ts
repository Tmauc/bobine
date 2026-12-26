import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const route of ["/labo", "/recherche?q=fondu", "/effets/coupe-en-j"]) {
  test(`${route} has 0 WCAG 2.2 AA violations and no horizontal overflow`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    await expect(page.locator("main h1")).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(violations).toEqual([]);
  });
}

test("rolls the home cut from the keyboard and refits both words", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const cut = page.getByRole("slider", { name: /coupe/ });
  await expect(cut).toHaveAttribute("aria-valuenow", "46");
  const word = page.locator(".hero-words b").first();
  await expect(word).toHaveAttribute("style", /font-stretch/);
  const before = (await word.boundingBox())?.width ?? 0;
  await cut.press("End");
  await expect(cut).not.toHaveAttribute("aria-valuenow", "46");
  expect((await word.boundingBox())?.width ?? 0).toBeGreaterThan(before);
});

test("lets the keyboard interrupt the opening roll", async ({ page }) => {
  await page.goto("/");
  const cut = page.getByRole("slider", { name: /coupe/ });
  await expect(page.locator(".hero-words b").first()).toHaveAttribute("style", /font-stretch/);
  await cut.press("End");
  const max = (await cut.getAttribute("aria-valuemax")) ?? "";
  // Longer than the roll itself: nothing may move the cut back.
  await page.evaluate(
    () =>
      new Promise<void>((done) => {
        const start = performance.now();
        const frame = (now: number) => {
          if (now - start > 1200) done();
          else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      }),
  );
  await expect(cut).toHaveAttribute("aria-valuenow", max);
});

test("keeps a look across pages and removes it on request", async ({ page }) => {
  await page.goto("/labo");
  await page.getByRole("button", { name: "Noir et blanc" }).click();
  await expect(page.locator('input[name="saturation"]')).toHaveValue("0");
  await page.goto("/");
  await expect(page.locator("#hero")).toHaveAttribute("data-live", "");
  await page.goto("/etalonnage/lire-les-scopes");
  await expect(page.locator(".chapter-band canvas.graded")).toBeVisible();
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("button", { name: "Retirer mon look" }).click();
  await expect(page.locator("canvas.graded")).toHaveCount(0);
});

test("follows the reading on the chapter timeline and jumps to a part", async ({ page }) => {
  await page.goto("/montage/penser-comme-un-monteur");
  const clips = page.getByRole("navigation", { name: "Parties du chapitre" }).getByRole("link");
  await expect(clips.first()).toHaveAttribute("aria-current", "location");
  await clips.nth(2).click();
  await expect(clips.nth(2)).toHaveAttribute("aria-current", "location");
});

test("finds an English term and redirects the old glossary chapters", async ({ page }) => {
  await page.goto("/recherche");
  await page.getByRole("searchbox", { name: "Chercher", exact: true }).fill("jump cut");
  await expect(page.locator(".search-hit").first()).toBeVisible();
  await page.goto("/montage/glossaire");
  await expect(page).toHaveURL(/\/glossaire$/);
});
