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

for (const [path, listen, change] of [
  ["/labo/rythme", "Lire", { name: "Tempo" }],
  ["/labo/son-et-coupe", "Écouter la coupe", { name: /Entrée du son/ }],
] as const)
  test(`${path} gives up a sound still loading when a setting changes`, async ({ page }) => {
    const { promise: held, resolve: release } = Promise.withResolvers<undefined>();
    await page.route("**/media/audio/**", async (route) => {
      await held;
      await route.continue();
    });
    await page.addInitScript(() => {
      Object.assign(globalThis, {
        AudioContext: class extends AudioContext {
          createBufferSource() {
            document.documentElement.dataset.heard = "";
            return super.createBufferSource();
          }
        },
      });
    });
    await open(page, path);
    const button = page.locator("[data-play]");
    const asked = page.waitForRequest("**/media/audio/**");
    await button.click();
    await asked;
    await page.getByRole("slider", change).press("ArrowRight");
    const loaded = page.waitForResponse("**/media/audio/**");
    release(undefined);
    await (await loaded).finished();
    await page.waitForTimeout(500);
    await expect(page.locator("html")).not.toHaveAttribute("data-heard");
    await expect(button).toHaveText(listen);
    // The next click plays the new setting.
    await button.click();
    await expect(page.locator("html")).toHaveAttribute("data-heard", "");
  });

test("corrects a scope exercise and moves to the next one", async ({ page }) => {
  await open(page, "/labo/scopes?exercice=8");
  await expect(page.locator(".quiz-cover")).toBeVisible();
  await page.getByRole("button", { name: /Froide/ }).click();
  await expect(page.locator(".quiz-verdict")).toContainText("Non, la réponse est");
  await expect(page.locator(".quiz-cover")).toBeHidden();
  await page.getByRole("button", { name: "Exercice suivant" }).press("Enter");
  await expect(page.locator(".quiz-count")).toHaveText("Exercice 9 sur 10");
  await expect(page).toHaveURL(/exercice=9/);
});

test("marks the clipped pixels cited in the scope correction", async ({ page }) => {
  await open(page, "/labo/scopes");
  await page.getByRole("button", { name: "À gauche", exact: true }).click();
  await expect(page.locator(".quiz-verdict")).toContainText("Oui.");
  const quiz = page.locator(".quiz");
  await expect(quiz).toHaveAttribute("data-marked", "");
  const painted = await quiz.locator(".quiz-marks").evaluate((canvas: HTMLCanvasElement) => {
    const data = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height).data;
    return data?.some((value, i) => i % 4 === 3 && value > 0);
  });
  expect(painted).toBe(true);
  await page.getByRole("button", { name: "Exercice suivant" }).press("Enter");
  await expect(quiz).not.toHaveAttribute("data-marked");
});

test("matches the second shot and reads the gap live", async ({ page }) => {
  await open(page, "/labo/raccord");
  const skin = page.locator("[data-patch=skin] b");
  await expect(skin).toContainText("trop sombre");
  const before = await skin.textContent();
  await page.getByRole("slider", { name: "Température" }).press("ArrowRight");
  await expect(skin).not.toHaveText(before ?? "");
  await page.getByRole("button", { name: "Montrer un réglage" }).click();
  await expect(skin).toContainText(/^[23],\d points trop clair, .* vers le cyan/);
});

test("calculates from the keyboard and shares the numbers", async ({ page }) => {
  await open(page, "/labo/calculateurs");
  const first = page.getByRole("group", { name: "Obturation et angle" });
  await expect(first.locator("output")).toHaveText("1/50 s");
  await first.getByLabel("Cadence").fill("24");
  await expect(first.locator("output")).toHaveText("1/48 s");
  await expect(page).toHaveURL(/fps=24/);
  await first.getByLabel("Cadence").fill("0");
  await expect(first.locator("output")).toHaveText("?");
});

test("works inside a chapter without touching its address", async ({ page }) => {
  const chapter = "/montage/la-page-edit-en-profondeur";
  await page.goto(chapter);
  const tool = page.locator("[data-tool=trim]");
  await tool.scrollIntoViewIfNeeded();
  await expect(tool).toHaveAttribute("data-ready", "");
  await page.getByRole("slider", { name: "Ripple, fin de A" }).press("ArrowLeft");
  await expect(tool.locator(".trim-notes li").nth(1)).toContainText("avance de 1 image");
  expect(new URL(page.url()).search).toBe("");
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(violations).toEqual([]);
});
