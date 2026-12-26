import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { labTools } from "../../src/config/navigation";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "load" });
  await expect(page.locator("[data-tool]").first()).toHaveAttribute("data-ready", "");
}

for (const { slug } of Object.values(labTools)) {
  test(`/labo/${slug} starts, fits the screen and has 0 WCAG 2.2 AA violations`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", ({ message }) => errors.push(message));
    await open(page, "/labo/" + slug);
    await expect(page.locator("main h1")).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("trims from the keyboard, shows the new frames and shares the result", async ({ page }) => {
  await open(page, "/labo/trim");
  await page.getByRole("button", { name: "Roll" }).click();
  const cut = page.getByRole("slider", { name: "Roll, coupe entre A et B" });
  await cut.press("ArrowRight");
  await cut.press("Shift+ArrowRight");
  await expect(cut).toHaveAttribute("aria-valuenow", "6");
  await expect(page.locator(".trim-total")).toHaveText(/inchangée/);
  await expect(page.locator(".trim-notes li").nth(0)).toContainText("s’allonge de 6 images");
  await expect(page.locator(".trim-notes li").nth(2)).toContainText("ne bouge pas");
  const time = () =>
    page
      .locator("video")
      .nth(1)
      .evaluate((v: HTMLVideoElement) => v.currentTime);
  await expect.poll(time).toBeCloseTo(26.5 / 24, 2);
  await expect(page).toHaveURL(/plans=24-78_26-74_14-62&geste=roll/);
  await page.reload();
  await expect(page.locator(".trim-notes li small").first()).toHaveText("2,25 s");
});

test("ripples with the pointer and plays the sequence", async ({ page }) => {
  await open(page, "/labo/trim");
  const edge = page.getByRole("slider", { name: "Ripple, fin de B" });
  await edge.scrollIntoViewIfNeeded();
  const box = await edge.boundingBox();
  if (!box) throw new Error("No handle");
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 30, y, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator(".trim-notes li").nth(1)).toContainText("raccourcit");
  await expect(page.locator(".trim-notes li").nth(2)).toContainText("avance");
  await page.getByRole("button", { name: "Lire la séquence" }).click();
  await expect(page.locator(".trim-picture").nth(3)).toHaveAttribute("data-on-air", "");
  await expect(page.getByRole("button", { name: "Lire la séquence" })).toBeVisible();
});

test("shifts the sound entry and plays only after a click", async ({ page }) => {
  const sounds: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/media/audio/")) sounds.push(request.url());
  });
  await open(page, "/labo/son-et-coupe");
  await page.getByRole("button", { name: "Coupe franche" }).click();
  const handle = page.getByRole("slider", { name: /Entrée du son/ });
  await handle.press("Shift+ArrowRight");
  await expect(page.locator(".tool-status")).toContainText("Coupe en L");
  await expect(page).toHaveURL(/decalage=5/);
  expect(sounds).toEqual([]);
  await page.getByRole("button", { name: "Écouter la coupe" }).click();
  await expect(page.locator("[data-picture=b]")).toBeVisible();
  expect(sounds).toHaveLength(2);
  await page.getByRole("button", { name: "Arrêter" }).click();
  await expect(page.getByRole("button", { name: "Écouter la coupe" })).toBeVisible();
});

test("places cuts, taps a tempo and plays the rhythm", async ({ page }) => {
  await open(page, "/labo/rythme");
  await page.getByRole("button", { name: "Chaque mesure" }).click();
  await page.getByRole("button", { name: "Mesure 1, temps 3", exact: true }).press("Enter");
  await expect(page.locator(".tool-status")).toContainText("5 plans");
  await expect(page).toHaveURL(/coupes=0\.2\.4\.8\.12/);
  const tap = page.getByRole("button", { name: "Tape le tempo" });
  for (let count = 0; count < 5; count++) {
    await tap.click();
    await page.waitForTimeout(400);
  }
  await expect(page.locator("output")).not.toHaveText("100 BPM");
  await page.getByRole("button", { name: "Lire", exact: true }).click();
  await expect(page.locator(".rhythm-stage img").nth(1)).toHaveAttribute("data-on", "");
  await page.getByRole("button", { name: "Arrêter" }).click();
  await expect(page.locator(".rhythm-stage img").first()).toHaveAttribute("data-on", "");
});
