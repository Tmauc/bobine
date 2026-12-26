// Pictures of the lab tools for /labo, taken from the tools themselves:
// node scripts/generate-lab-shots.mjs http://127.0.0.1:4321 (a running site, and Playwright's Chromium).
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { labTools } from "../src/config/navigation.ts";

const origin = process.argv[2] ?? "http://127.0.0.1:4321";
const output = process.argv[3] ?? "public/media/lab";
const width = 1440;
const height = 640;
/** Address and gesture that show each tool at work rather than at rest. */
const states = {
  trim: [
    "?plans=50-98_30-84_40-88&geste=slip",
    (page) => page.locator("[data-handle=slip-1]").press("Shift+ArrowLeft"),
  ],
  "sound-cut": ["?decalage=-18"],
  rhythm: [""],
  scopes: ["?exercice=4", (page) => page.locator("[data-choice='0']").click()],
  match: ["?cas=1"],
  calculators: [""],
  grade: ["", (page) => page.locator("[data-preset=warm]").click()],
};

mkdirSync(output, { recursive: true });
const browser = await chromium.launch({
  args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width, height: 1000 },
  reducedMotion: "reduce",
});
await Promise.all(
  Object.entries(labTools).map(async ([id, { slug }]) => {
    const [query, act] = states[id];
    const page = await context.newPage();
    await page.goto(`${origin}/labo/${slug}${query}`);
    const tool = page.locator("[data-tool][data-ready]");
    await tool.waitFor();
    await act?.(page);
    await page.waitForTimeout(2500);
    const box = await tool.boundingBox();
    const top = box.y + (await page.evaluate(() => scrollY));
    const shot = sharp(
      await page.screenshot({ fullPage: true, clip: { x: 0, y: top, width, height } }),
    );
    await Promise.all([
      shot.clone().avif({ quality: 55 }).toFile(`${output}/${id}.avif`),
      shot.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`${output}/${id}.jpg`),
    ]);
    await page.close();
  }),
);
await browser.close();
