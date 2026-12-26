import { expect, test } from "@playwright/test";

test("the wall only keeps the pictures of the demos near the screen", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "Phones have the least memory");
  test.setTimeout(90_000);
  await page.goto("/effets");
  const canvases = page.locator("canvas[data-demo]");
  const painted = () =>
    canvases.evaluateAll((all) => all.filter((c) => (c as HTMLCanvasElement).height > 150).length);
  const kept = () =>
    canvases.evaluateAll(
      (all) => all.filter((c) => "ready" in c.dataset && (c as HTMLCanvasElement).width > 0).length,
    );
  await expect.poll(kept, { timeout: 20_000 }).toBeGreaterThan(0);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 1200) {
    await page.evaluate((top) => {
      scrollTo(0, top);
    }, y);
    await page.waitForTimeout(150);
  }
  expect(await painted()).toBeGreaterThan(20);
  await expect.poll(kept).toBeLessThan(60);
  await page.evaluate(() => {
    scrollTo(0, 0);
  });
  await expect(canvases.first()).toHaveAttribute("data-ready");
  // An emptied tile shows its name again, as before its first picture.
  await expect(canvases.last()).not.toHaveAttribute("data-ready");
});

test("a clip is erased once no demo shows it", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "Phones have the least memory");
  await page.goto("/credits");
  const widths = await page.evaluate(async () => {
    const path = "/src/lib/demos/media.ts";
    const { loadFilm, releaseFilm } = (await import(
      path
    )) as typeof import("../../src/lib/demos/media");
    const used = await loadFilm("fawnLive");
    await loadFilm("fawnLive");
    const gone = await loadFilm("koi");
    const last = await loadFilm("train");
    for (const name of ["fawnLive", "koi", "train"] as const) releaseFilm(name);
    await Promise.resolve();
    return [used, gone, last].map(({ frames }) => (frames[0] as HTMLCanvasElement).width);
  });
  expect(widths).toEqual([640, 0, 640]);
});
