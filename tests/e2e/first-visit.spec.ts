import { expect, test, type Page } from "@playwright/test";

const CHAPTER = "/montage/installer-resolve-et-sortir-sa-premiere-video?parcours=clip-qui-frappe";
const isPhone = (page: Page) => (page.viewportSize()?.width ?? 0) < 720;

test("keeps the longest section title in its own column", async ({ page }) => {
  await page.goto("/ressources");
  const { title, text, width } = await page.evaluate(async () => {
    await document.fonts.ready;
    const range = document.createRange();
    range.selectNodeContents(document.querySelector(".page-band h1") ?? document.body);
    const side = document.querySelector(".page-band div")?.getBoundingClientRect();
    return { title: range.getBoundingClientRect().right, text: side?.left ?? 0, width: innerWidth };
  });
  expect(title).toBeLessThanOrEqual(isPhone(page) ? width : text);
});

for (const [path, picture] of [
  ["/labo/raccord", ".match-screen"],
  ["/labo/etalonneur", ".lab-frame"],
] as const)
  test(`${path} keeps the picture in sight while a phone moves a slider`, async ({ page }) => {
    test.skip(!isPhone(page), "The desk sits beside the picture on a wide screen");
    await page.goto(path);
    await expect(page.locator("[data-tool]")).toHaveAttribute("data-ready", "");
    const slider = page.getByRole("slider", { name: "Teinte" });
    await slider.evaluate((node) => {
      node.scrollIntoView({ block: "center" });
    });
    await expect(slider).toBeInViewport({ ratio: 1 });
    await expect(page.locator(picture)).toBeInViewport({ ratio: 0.99 });
  });

test("brings the active filter back in view on reset", async ({ page }) => {
  await page.goto("/effets");
  await page.locator(".filter-types label", { hasText: "Transition" }).click();
  await page.getByRole("button", { name: "Réinitialiser" }).click();
  await expect(page.locator("#count")).toHaveText(/^2\d\d effets$/);
  await expect(page.locator(".filter-types label").first()).toBeInViewport({ ratio: 0.99 });
});

test("shows the picture of the next scope exercise", async ({ page }) => {
  await page.goto("/labo/scopes");
  await expect(page.locator("[data-tool]")).toHaveAttribute("data-ready", "");
  await page.getByRole("button", { name: "Au centre" }).click();
  await page.getByRole("button", { name: "Exercice suivant" }).click();
  await expect(page.locator(".quiz-frame")).toBeInViewport({ ratio: 0.99 });
});

test("opens the whole titles of a chapter and jumps from there", async ({ page }) => {
  await page.goto(CHAPTER);
  // The first sentences show without scrolling.
  const intro = await page.locator(".part-intro p").first().boundingBox();
  const strip = await page.locator("#timeline").boundingBox();
  expect((intro?.y ?? Infinity) + (intro?.height ?? 0)).toBeLessThanOrEqual(strip?.y ?? 0);
  const open = page.getByRole("button", { name: "Sommaire" });
  await open.click();
  const contents = page.locator("#contents");
  await contents.getByRole("link", { name: "9. Exporte" }).click();
  await expect(contents).toBeHidden();
  await expect(page.getByRole("heading", { name: "9. Exporte" })).toBeInViewport();
  await expect(open).toBeVisible();
});

test("paints the poster of a sound demo even when its clips cannot be read", async ({ page }) => {
  await page.route("**/media/clips/**", (route) => route.abort());
  await page.goto("/effets");
  await page.locator(".filter-types label", { hasText: "Son" }).click();
  for (const name of ["coupe-en-j", "coupe-en-l"]) {
    const tile = page.locator(`#effects a[href="/effets/${name}"]`);
    await tile.scrollIntoViewIfNeeded();
    await expect(tile.locator("canvas")).toHaveAttribute("data-poster", "");
    await expect(tile.locator(".effect-name")).toHaveCSS("clip-path", "none");
  }
});

test("an effect waits at the start under a telling picture, and plays from there", async ({
  page,
}) => {
  await page.goto("/effets/texte-incruste-dans-un-reflet");
  const canvas = page.locator("canvas[data-player][data-ready]");
  const position = page.getByRole("slider", { name: "Position" });
  const picture = () => canvas.evaluate((node: HTMLCanvasElement) => node.toDataURL());
  await expect(canvas).toBeVisible();
  await expect(position).toHaveValue("0");
  const waiting = await picture();
  await canvas.press("Home");
  expect(await picture()).not.toBe(waiting);

  await page.reload();
  await expect(canvas).toBeVisible();
  const start = await position.evaluate((range: HTMLInputElement) => {
    range.closest(".effect-player")?.querySelector("button")?.click();
    return new Promise<number>((resolve) => {
      const look = () => {
        if (range.valueAsNumber > 0) resolve(range.valueAsNumber);
        else requestAnimationFrame(look);
      };
      look();
    });
  });
  expect(start).toBeLessThan(0.2);
});
