import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** The function table starts folded on phones only. */
async function unfold(page: Page) {
  const fold = page.locator("#feature-details");
  await expect(fold).toHaveAttribute("data-ready", "");
  const phone = (page.viewportSize()?.width ?? 0) < 960;
  await expect(fold).toHaveJSProperty("open", !phone);
  if (phone) await fold.locator("summary").click();
}

for (const route of [
  "/labo",
  "/parcours",
  "/recherche?q=fondu",
  "/effets/coupe-en-j",
  "/gratuit-ou-studio",
  "/depannage",
  "/ecran",
  "/parcours/premier-vlog",
]) {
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

test("wears a look only on request, never on grading lessons, and removes it", async ({ page }) => {
  await page.goto("/labo/etalonneur");
  await page.getByRole("button", { name: "Noir et blanc" }).click();
  await expect(page.locator('input[name="saturation"]')).toHaveValue("0");
  const remove = page.getByRole("button", { name: "Retirer mon look" });
  await expect(remove).toBeHidden();
  await page.getByRole("checkbox", { name: /Appliquer mon look/ }).check();
  await expect(remove).toBeVisible();
  await page.goto("/");
  await expect(page.locator("#hero")).toHaveAttribute("data-live", "");
  await page.goto("/etalonnage/comprendre-l-image-enregistree");
  await expect(remove).toBeVisible();
  await expect(page.locator("img[data-gradable]").first()).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.locator("canvas.graded")).toHaveCount(0);
  await page.goto("/montage/cadre-et-composition");
  await expect(page.locator(".chapter-band canvas.graded")).toBeVisible();
  await remove.click();
  await expect(remove).toBeHidden();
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

test("filters the Studio table from the keyboard and redirects the old address", async ({
  page,
}) => {
  await page.goto("/agents/fonctions-resolve");
  await expect(page).toHaveURL(/\/gratuit-ou-studio$/);
  await unfold(page);
  await page.getByRole("searchbox", { name: /Chercher une fonction/ }).fill("magic mask");
  await expect(page.locator("#feature-count")).toHaveText("1 fonction");
  await page.getByRole("button", { name: "Réinitialiser" }).press("Enter");
  await expect(page.locator("#feature-count")).toHaveText("112 fonctions");
  await page.getByRole("radio", { name: "Gratuit" }).focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#features tbody tr:visible")).toHaveCount(15);
});

test("keeps route progress only once ticked, and clears it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Une interview nette/ }).click();
  await expect(page).toHaveURL(/\/parcours\/interview-nette$/);
  const stored = () => page.evaluate(() => Object.keys(localStorage).join());
  await expect(page.locator("#route-count")).toHaveText(/^0 sur/);
  expect(await stored()).toBe("");
  const first = page.getByRole("checkbox").first();
  await first.press("Space");
  await page.reload();
  await expect(first).toBeChecked();
  await expect(page.locator("#route-count")).toHaveText(/^1 sur/);
  await page.getByRole("button", { name: "Effacer ma progression" }).press("Enter");
  await expect(first).not.toBeChecked();
  expect(await stored()).toBe("");
});

test("keeps keyboard focus below the sticky filters of the Studio table", async ({ page }) => {
  await page.goto("/gratuit-ou-studio");
  await unfold(page);
  await page.locator("#features tbody a").nth(60).focus();
  for (let step = 0; step < 25; step++) {
    await page.keyboard.press("Shift+Tab");
    const obscured = await page.evaluate(() => {
      const focus = document.activeElement?.getBoundingClientRect();
      const bar = document.querySelector("#feature-filters")?.getBoundingClientRect();
      return !focus || !bar || focus.top < bar.bottom - 1;
    });
    expect(obscured, `step ${String(step)}`).toBe(false);
  }
});
