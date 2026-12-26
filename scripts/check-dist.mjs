import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { SITE_CONFIG } from "../src/config/site.ts";

const output = existsSync(".cloudflare/output/v1/workers/default/assets")
  ? ".cloudflare/output/v1"
  : "dist";
const root =
  output === "dist"
    ? existsSync("dist/client")
      ? "dist/client"
      : "dist"
    : join(output, "workers/default/assets");
const read = (file) => readFileSync(join(root, file), "utf8");
const files = new Set();
let count = 0,
  total = 0;
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const bytes = statSync(path).size;
  count++;
  total += bytes;
  assert(bytes < 25_000_000, "File over 25 MB: " + path);
  const name = relative(root, path);
  if (!name.startsWith("../")) files.add("/" + name);
}
assert(count < 20_000 && total < 200_000_000, "Output exceeds file count or size budget");
const origin = SITE_CONFIG.defaultSiteUrl;
const routes = new Set();
for (const match of read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)) {
  const url = new URL(match[1]);
  assert.equal(url.origin, origin);
  assert(!routes.has(url.pathname), "Duplicate sitemap entry: " + url.pathname);
  routes.add(url.pathname);
}
const pageFile = (path) => (path === "/" ? "/index.html" : path + ".html");
assert(routes.has("/") && read("robots.txt").includes(origin + "/sitemap.xml"));
for (const path of routes) {
  const html = read(pageFile(path));
  assert(
    html.includes('rel="canonical" href="' + origin + path + '"'),
    "Canonical mismatch: " + path,
  );
  assert(html.includes('type="application/ld+json"') && html.includes('<html lang="fr"'), path);
  assert(
    !/<iframe\b|\s(?:src|poster|srcset)=["'](?:https?:)?\/\//i.test(html),
    "Remote media: " + path,
  );
  for (const [, value] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    const target = new URL(value, origin + path);
    if (target.origin !== origin) continue;
    assert(
      routes.has(target.pathname) || files.has(target.pathname),
      "Broken link on " + path + ": " + value,
    );
    if (target.hash && routes.has(target.pathname)) {
      const dest = target.pathname === path ? html : read(pageFile(target.pathname));
      assert(
        dest.includes('id="' + decodeURIComponent(target.hash.slice(1)) + '"'),
        "Broken anchor on " + path + ": " + value,
      );
    }
  }
}
for (const file of files)
  if (file.endsWith(".html") && file !== "/404.html") {
    const path = file === "/index.html" ? "/" : file.slice(0, -5);
    assert(routes.has(path), "Missing sitemap entry: " + path);
  }
console.log({ output, pages: routes.size, count, bytes: total });
