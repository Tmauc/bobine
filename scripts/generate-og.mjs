// Share cards in public/og, one per section: node scripts/generate-og.mjs (needs Playwright's Chromium).
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { SITE_CONFIG } from "../src/config/site.ts";

const tokens = readFileSync("src/styles/tokens.css", "utf8");
const data = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;
const font = (name, file) =>
  `@font-face{font-family:"${name} Variable";font-weight:100 900;font-stretch:50% 150%;src:url(${data(
    `node_modules/@fontsource-variable/${file}-normal.woff2`,
    "font/woff2",
  )})}`;
const photo = (name) => data(`public/media/images/${name}-1280.jpg`, "image/jpeg");
const cards = {
  montage: ["Montage", "editing", "tos-01-2a-amsterdam-bridge", "42% 40%"],
  etalonnage: ["Étalonnage", "grading", "tos-04-3e-warm-trio", "34% 40%"],
  effets: ["Effets", "effects", "tos-07-3f-golden-backlight", "56% 35%"],
  labo: ["Labo", "lab", "tos-09-1a-robot-junkyard", "50% 45%"],
  agents: ["Agents", "agents", "tos-05-6a-bridge-robot", "56% 40%"],
};
const style = `${font("Anybody", "anybody/files/anybody-latin-standard")}${tokens}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:var(--page);color:var(--on-flat);display:grid}
b{font:800 190px/.88 var(--display);letter-spacing:var(--track-wide);white-space:nowrap;display:inline-block}
.shot{background-size:cover}.name{position:absolute;left:44px;top:32px;font:800 44px/1 var(--display);font-stretch:125%;color:var(--ink);background:var(--page);padding:14px 20px}
.words{display:grid;grid-template-columns:46% 1fr}.words div{padding:26px 28px 30px 44px;overflow:hidden}.words b{font-size:150px}.head{position:absolute;left:calc(46% - 3px);top:0;bottom:0;width:6px;background:var(--ink)}`;
const name = `<p class="name">${SITE_CONFIG.name}</p>`;

function home() {
  const half = (plate, side) =>
    `<div class="shot" style="position:absolute;inset:0 0 200px;background:url(${photo(plate)}) 42% 45%/cover;clip-path:inset(0 ${side})"></div>`;
  return `<body style="grid-template-rows:1fr 200px">${half("tos-04-2b-ivy-house-log", "54% 0 0")}${half("tos-04-2b-ivy-house-graded", "0 0 46%")}<span></span>
<div class="words"><div style="background:var(--editing)"><b>Monter</b></div><div style="background:var(--grading)"><b>Étalonner</b></div></div><i class="head"></i>${name}</body>`;
}
function section([title, colour, plate, focus]) {
  return `<body style="grid-template-rows:1fr 236px"><div class="shot" style="background:url(${photo(plate)}) ${focus}/cover"></div>
<div style="background:var(--${colour});padding:32px 44px;overflow:hidden"><b>${title}</b></div>${name}</body>`;
}

mkdirSync("public/og", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [file, body] of [
  ["accueil", home()],
  ...Object.entries(cards).map(([file, card]) => [file, section(card)]),
]) {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${style}</style>${body}`);
  await page.evaluate(async () => {
    await document.fonts.load("800 190px 'Anybody Variable'");
    for (const word of document.querySelectorAll("b")) {
      const box = getComputedStyle(word.parentElement);
      const room =
        word.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
      for (let axis = 150; axis >= 50; axis--) {
        word.style.fontStretch = axis + "%";
        if (word.offsetWidth <= room) break;
      }
    }
  });
  await page.screenshot({ path: `public/og/${file}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();
