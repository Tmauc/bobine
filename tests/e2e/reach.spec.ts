import { expect, test, type Page } from "@playwright/test";

/** A laptop zoomed to 200 %. */
const ZOOMED = { width: 720, height: 450 };

// These tests set their own window sizes.
test.skip(({ viewport }) => viewport?.width !== 1440, "Desktop project only");

const pageWidth = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth);

for (const size of [{ width: 390, height: 844 }, ZOOMED])
  test(`reaches every effect type at ${String(size.width)} px`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/effets");
    const row = page.locator(".filter-types");
    expect(await row.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
    const last = page.getByRole("radio", { name: "Transition" });
    await last.focus();
    await expect(page.locator(".filter-types label").last()).toBeInViewport({ ratio: 0.95 });
    await page.keyboard.press("Space");
    await expect(last).toBeChecked();
    expect(await pageWidth(page)).toBeLessThanOrEqual(size.width);
    expect(await page.evaluate(() => scrollX)).toBe(0);
  });

test("never cuts a word on the guide pages", async ({ page }) => {
  test.setTimeout(90_000);
  for (const path of ["/montage", "/etalonnage"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [390, 720, 961, 1100, 1201, 1280, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      const cut = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>(".guide-track h2, .guide-clip b")].flatMap(
          (title) => {
            const text = document.createRange();
            text.selectNodeContents(title);
            const box = title.closest(".guide-track-head, .guide-clip")?.getBoundingClientRect();
            return box && text.getBoundingClientRect().right <= box.right + 0.5
              ? []
              : [title.textContent.trim()];
          },
        ),
      );
      expect.soft(cut, `${path} at ${String(width)}`).toEqual([]);
    }
  }
});

for (const size of [ZOOMED, { width: 1440, height: 900 }])
  test(`never hides the focus behind the chapter strip at ${String(size.width)} px`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/etalonnage/la-peau?parcours=image-de-cinema");
    const hidden: string[] = [];
    for (const key of ["Tab", "Shift+Tab"])
      for (let step = 0; step < 90; step++) {
        await page.keyboard.press(key);
        const name = await page.evaluate(() => {
          const node = document.activeElement;
          const bar = document.querySelector("#timeline");
          if (!node || !bar || node === document.body || bar.contains(node)) return "";
          const box = node.getBoundingClientRect();
          const strip = bar.getBoundingClientRect();
          const covered =
            (box.top >= strip.top && box.bottom <= strip.bottom) ||
            box.top >= innerHeight ||
            box.bottom <= 0;
          return covered ? (node.textContent.trim() || node.tagName).slice(0, 40) : "";
        });
        if (name) hidden.push(`${key} ${String(step)} ${name}`);
      }
    expect(hidden).toEqual([]);
  });
