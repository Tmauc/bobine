import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { homedir } from "node:os";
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
const binary = /^\.(avif|jpe?g|png|webp|gif|mp4|m4a|woff2?|wasm|ico|gz)$/;
// The author signs with a pseudonym: any longer word built on it would be a real name.
const fullName = new RegExp("\\b\\w*" + SITE_CONFIG.authorName + "[a-zà-ÿ]+", "i");
// Machine paths, checked in every file.
const localPaths = [homedir(), process.cwd(), "/home/" + SITE_CONFIG.authorName.toLowerCase()];
const forbidden = {
  "placeholder address": /raccord\.example|example\.invalid|davinci\.mauc\.ai/i,
  // Quotes and colons are excluded so that bundled JSX objects do not count.
  "unfilled placeholder": /à renseigner|\{\{CONFIRME|\{\{[\wÀ-ÿ ,.-]+\}\}/i,
  "real name": fullName,
};
// The MIT notice of Astro's vendored shorthash, which the license requires us to keep.
const allowedEmails = new Set([SITE_CONFIG.contactEmail, "bibig@me.com"]);
const leaks = [];
function checkPrivacy(path, text) {
  if (localPaths.some((local) => text.includes(local))) leaks.push("machine path in " + path);
  if (binary.test(extname(path))) return;
  for (const [label, pattern] of Object.entries(forbidden)) {
    const found = pattern.exec(text);
    if (found) leaks.push(`${label} in ${path}: ${found[0]}`);
  }
  for (const [email] of text.matchAll(/[\w.%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}/gi))
    // Documentation domains (RFC 2606) come from examples inside libraries.
    if (!allowedEmails.has(email) && !/@example\.(com|org|net)$/i.test(email))
      leaks.push(`e-mail in ${path}: ${email}`);
}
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
  checkPrivacy(path, readFileSync(path, "utf8"));
  const name = relative(root, path);
  if (!name.startsWith("../")) files.add("/" + name);
}
assert(count < 20_000 && total < 200_000_000, "Output exceeds file count or size budget");
assert.deepEqual(leaks, []);
const origin = SITE_CONFIG.defaultSiteUrl;
const routes = new Set();
for (const match of read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)) {
  const url = new URL(match[1]);
  assert.equal(url.origin, origin);
  assert(!routes.has(url.pathname), "Duplicate sitemap entry: " + url.pathname);
  routes.add(url.pathname);
}
const pageFile = (path) => (path === "/" ? "/index.html" : path + ".html");
const effects = read(pageFile("/effets"));
assert(!/<canvas\b[^>]*\bdata-demo\b/.test(effects), "Wall preview canvases must mount on demand");
assert(Buffer.byteLength(effects) < 145_000, "Effect wall HTML exceeds 145 kB");
for (const name of files) {
  if (!name.startsWith("/media/images/") || !name.endsWith("-1280.avif")) continue;
  for (const [width, budget] of [
    [480, 20_000],
    [800, 45_000],
  ]) {
    const variant = name.replace("-1280.avif", `-${width}.avif`);
    assert(files.has(variant), "Missing responsive image: " + variant);
    assert(
      statSync(join(root, variant)).size < budget,
      "Responsive image exceeds budget: " + variant,
    );
  }
}
assert(routes.has("/") && read("robots.txt").includes(origin + "/sitemap.xml"));
// Two indexable pages must never compete with the same search result text.
const seen = {
  title: /<title>(.*?)<\/title>/s,
  description: /<meta name="description" content="([^"]*)"/,
};
const taken = new Map();
for (const path of routes) {
  const html = read(pageFile(path));
  for (const [label, pattern] of Object.entries(seen)) {
    const value = pattern.exec(html)?.[1];
    assert(value, "Missing " + label + ": " + path);
    const key = label + " " + value;
    assert(!taken.has(key), `Same ${label} on ${taken.get(key)} and ${path}: ${value}`);
    taken.set(key, path);
  }
  assert(
    html.includes('rel="canonical" href="' + origin + path + '"'),
    "Canonical mismatch: " + path,
  );
  assert(html.includes('type="application/ld+json"') && html.includes('<html lang="fr"'), path);
  const inline = /<script(?![^>]*(?:\ssrc=|ld\+json))[^>]*>|<[a-z][^>]*\son[a-z]+=/i.exec(html);
  assert(!inline, `Script refused by the CSP on ${path}: ${inline?.[0]}`);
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
// No orphan: every page is linked from at least one other page.
const linked = new Set();
for (const path of routes)
  for (const [, value] of read(pageFile(path)).matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const { origin: host, pathname } = new URL(value, origin + path);
    if (host === origin && pathname !== path) linked.add(pathname);
  }
assert.deepEqual(
  [...routes].filter((path) => path !== "/" && !linked.has(path)),
  [],
  "Orphan pages",
);
console.log({ output, pages: routes.size, count, bytes: total });
