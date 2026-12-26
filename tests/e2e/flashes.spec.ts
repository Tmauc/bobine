import { expect, test } from "@playwright/test";
import { maxChanges } from "../support/flashes";

const tabs = 5;

/** WCAG 2.3.1: nothing flashes more than three times in any one second. */
test("no demo flashes more than three times per second", async ({ playwright, baseURL }, {
  project,
}) => {
  test.skip(project.name !== "desktop", "The pictures do not depend on the screen");
  test.setTimeout(120_000);
  // One browser per tab, for as many software renderers. A light page is enough, for its fonts.
  const browsers = await Promise.all(
    Array.from({ length: tabs }, () => playwright.chromium.launch()),
  );
  const pages = await Promise.all(browsers.map((browser) => browser.newPage({ baseURL })));
  await Promise.all(
    pages.map(async (page) => {
      // Without it clips decode picture by picture: slower, but the same pictures every time.
      await page.addInitScript(() => {
        Reflect.deleteProperty(HTMLVideoElement.prototype, "requestVideoFrameCallback");
      });
      await page.goto("/credits");
    }),
  );
  const run = pages.map((page, tab) =>
    page.evaluate(
      async ([tab, tabs]) => {
        const path = "/tests/support/measure-flashes.ts";
        const { measureDemo, shareOf } = (await import(
          path
        )) as typeof import("../support/measure-flashes");
        const results = [];
        for (const id of await shareOf(tab, tabs)) results.push(await measureDemo(id));
        return results;
      },
      [tab, tabs] as const,
    ),
  );
  const results = (await Promise.all(run)).flat();
  await Promise.all(browsers.map((browser) => browser.close()));
  expect(results).toHaveLength(223);
  if (process.env.FLASH_REPORT)
    console.log(JSON.stringify(results.toSorted((a, b) => b.changes - a.changes)));
  expect(results.filter(({ changes }) => changes > maxChanges)).toEqual([]);
});
