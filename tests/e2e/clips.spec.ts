import { expect, test } from "@playwright/test";

test("clips load whole, for hosts without byte ranges, and decode without frame callbacks", async ({
  page,
}, { project }) => {
  test.skip(project.name !== "mobile", "Safari on phones is the browser at risk");
  const clips: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/media/clips/"))
      clips.push(`${request.resourceType()} ${request.headers().range ?? "whole"}`);
  });
  await page.addInitScript(() => {
    Reflect.deleteProperty(HTMLVideoElement.prototype, "requestVideoFrameCallback");
    HTMLVideoElement.prototype.play = () => Promise.reject(new Error("Low power mode"));
  });
  await page.goto("/effets/coupe-en-j");
  await expect(page.locator("canvas[data-player][data-ready]")).toBeVisible({ timeout: 30_000 });
  expect(clips.length).toBeGreaterThan(1);
  expect(new Set(clips)).toEqual(new Set(["fetch whole"]));
});
