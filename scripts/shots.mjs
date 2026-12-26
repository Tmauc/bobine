// Screenshots of every template at three sizes: node scripts/shots.mjs '[["name","/path","top|full|<scroll px>","selector to click"]]' [sizes]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const SIZES = { d: [1440, 900], m: [390, 844], w: [2560, 1440] };
const shots = JSON.parse(process.argv[2]);
const sizes = (process.argv[3] ?? "d,m,w").split(",");
const port = 4399;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(
  "node_modules/.bin/astro",
  ["dev", "--ignore-lock", "--host", "127.0.0.1", "--port", String(port)],
  { env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" }, detached: true },
);
server.stderr.on("data", (data) => process.stderr.write(data));
process.on("exit", () => process.kill(-server.pid));

for (let tries = 0; ; tries++) {
  const up = await fetch(origin + "/robots.txt").then(
    ({ ok }) => ok,
    () => false,
  );
  if (up) break;
  if (tries > 50) throw new Error("Server did not start");
  await new Promise((resolve) => setTimeout(resolve, 500));
}
mkdirSync(".shots/design", { recursive: true });
const browser = await chromium.launch({
  args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
});
for (const size of sizes) {
  const [width, height] = SIZES[size];
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: size === "m" });
  await Promise.all(
    shots.map(async ([name, path, mode = "top", click]) => {
      const page = await context.newPage();
      page.on("pageerror", (error) => console.log(`${name}-${size} ERROR ${error.message}`));
      page.on("console", (message) => {
        if (message.type() === "error") console.log(`${name}-${size} ${message.text()}`);
      });
      await page.goto(origin + path, { waitUntil: "load" });
      if (mode === "full")
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
            scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 150));
          }
          scrollTo(0, 0);
        });
      else if (mode !== "top") await page.evaluate((y) => scrollTo(0, y), Number(mode));
      if (click) await page.click(click);
      await page.waitForTimeout(2500);
      const wide = await page.evaluate(() =>
        document.documentElement.scrollWidth <= innerWidth + 1
          ? []
          : [...document.querySelectorAll("body *")]
              .filter((node) => {
                if (node.getBoundingClientRect().right <= innerWidth + 1) return false;
                for (let up = node; up && up !== document.body; up = up.parentElement)
                  if (getComputedStyle(up).overflowX !== "visible") return false;
                return true;
              })
              .map((node) => node.tagName + "." + node.className)
              .slice(0, 6),
      );
      if (wide.length) console.log(`${name}-${size} OVERFLOW ${wide.join(" ")}`);
      await page.screenshot({
        path: `.shots/design/${name}-${size}.jpg`,
        type: "jpeg",
        quality: 80,
        fullPage: mode === "full",
      });
      await page.close();
    }),
  );
  await context.close();
}
await browser.close();
process.exit(0);
