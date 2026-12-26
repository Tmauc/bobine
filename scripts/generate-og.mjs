import sharp from "sharp";
import { SITE_CONFIG } from "../src/config/site.ts";
const title = SITE_CONFIG.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="${SITE_CONFIG.themeColor}"/>
<g fill="#ededed" font-family="sans-serif">
<text x="74" y="310" font-size="192" font-weight="bold">${title}</text>
<text x="84" y="418" font-size="52">Montage et étalonnage</text>
</g></svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og/fr.png");
