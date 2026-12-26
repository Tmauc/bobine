import { expect, test, type Page } from "@playwright/test";

const page = "/effets/coupe-en-j";
const states = (tab: Page) =>
  tab.evaluate(() => (globalThis as { sounds?: AudioContext[] }).sounds?.map((c) => c.state));

test.beforeEach(async ({ page: tab }) => {
  await tab.addInitScript(() => {
    const sounds: AudioContext[] = [];
    Object.assign(globalThis, {
      sounds,
      AudioContext: class extends AudioContext {
        constructor() {
          super();
          sounds.push(this);
        }
      },
    });
  });
  await tab.goto(page);
  await expect(tab.locator("canvas[data-player][data-ready]")).toBeVisible({ timeout: 30_000 });
});

test("a demo stays silent until asked, then can be muted while it plays", async ({ page: tab }) => {
  await expect(tab.getByText("Ce qu’on entend : ambiance de forêt")).toBeVisible();
  const play = tab.getByRole("button", { name: "Lire", exact: true });
  await play.click();
  await tab.getByRole("button", { name: "Pause" }).click();
  expect(await states(tab)).toEqual([]);

  await tab.getByRole("button", { name: "Lire avec le son" }).click();
  await expect.poll(() => states(tab)).toEqual(["running"]);
  await expect(tab.getByRole("button", { name: "Pause" })).toBeVisible();
  await tab.getByRole("button", { name: "Couper le son" }).click();
  await expect(tab.getByRole("button", { name: "Lire avec le son" })).toBeVisible();
  await expect(tab.getByRole("button", { name: "Pause" })).toBeVisible();
  await expect.poll(() => states(tab)).toEqual(["closed"]);
});

test("sound stops with the picture and when the demo leaves the screen", async ({ page: tab }) => {
  const listen = tab.getByRole("button", { name: "Lire avec le son" });
  await listen.click();
  await tab.getByRole("button", { name: "Pause" }).click();
  await expect.poll(() => states(tab)).toEqual(["closed"]);
  await listen.click();
  await expect(tab.getByRole("button", { name: "Pause" })).toBeVisible();
  await tab.evaluate(() => {
    scrollTo(0, document.body.scrollHeight);
  });
  await expect.poll(() => states(tab)).toEqual(["closed", "closed"]);
  await expect(tab.getByRole("button", { name: "Lire", exact: true })).toBeAttached();
});

test("demos with sound are heard, never too loud, and silent where the timeline is empty", async ({
  page: tab,
}, { project }) => {
  test.skip(project.name !== "desktop", "The mix does not depend on the screen");
  const demos = await tab.evaluate(async () => {
    const path = "/tests/support/render-sound.ts";
    return ((await import(path)) as typeof import("../support/render-sound")).renderAll();
  });
  expect(demos.length).toBeGreaterThan(40);
  if (process.env.SOUND_REPORT) console.log(`SOUND${JSON.stringify(demos)}`);
  for (const { id, whole, late } of demos)
    for (const slices of [whole, late]) {
      const loudest = Math.max(...slices.map(({ peak }) => peak));
      expect(loudest, id).toBeGreaterThan(0.05);
      expect(loudest, id).toBeLessThan(0.9);
      for (const { silent, loudness, time } of slices)
        if (silent) expect(loudness, `${id} at ${String(time)}`).toBeLessThan(0.001);
    }
});
