import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { parse } from "yaml";
import { marked } from "marked";
import { schemas } from "../src/lib/content/schemas.ts";
import { credits } from "../src/data/credits.ts";
import { chapterSection, rootPages } from "../src/config/navigation.ts";
import { mapMarker, mapView } from "../src/lib/screen/maps.ts";
import { trackRank } from "../src/lib/content/tracks.ts";

const routes = new Set(["/", ...rootPages]);
const indexes = {};
const sources = new Map();
const chapters = [];
const orders = new Set();
const anchors = new Set();
const read = (file) => readFileSync(file, "utf8");
function insert(set, value) {
  assert(!set.has(value), "Duplicate: " + value);
  set.add(value);
}
for (const [name, schema] of Object.entries(schemas)) {
  const base = "src/content/" + name + "/";
  const index = (indexes[name] = new Map());
  for (const file of globSync(base + "**/*.{json,md}")) {
    const id = file.slice(base.length).replace(/\.(json|md)$/, "");
    assert(!index.has(id), "Duplicate id: " + file);
    const raw = read(file);
    const article = name === "chapters";
    const match = article && /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/.exec(raw);
    assert(!article || match, "Invalid frontmatter: " + file);
    const result = schema.safeParse(article ? parse(match[1]) : JSON.parse(raw));
    assert(result.success, file + " " + result.error?.message);
    const data = result.data;
    index.set(id, data);
    if (article) {
      const section = chapterSection(data.guide);
      assert(id.startsWith(section + "/"), "Wrong guide: " + file);
      insert(orders, section + "/" + data.order);
      trackRank(data);
      chapters.push({ file, body: match[2] });
    }
    if (data.slug && name !== "troubleshooting") {
      const section = article
        ? chapterSection(data.guide)
        : {
            effects: "effets",
            workshops: "ateliers",
            creators: "createurs",
            glossary: "glossaire",
          }[name];
      insert(routes, "/" + section + "/" + data.slug);
    }
    if (name === "sources") {
      assert(!sources.has(data.url), "Duplicate source: " + file);
      sources.set(data.url, data);
    }
  }
}

function lookup(url) {
  const key = url.replace(/^(https:\/\/youtu\.be\/[\w-]{11})\?t=\d+$/, "$1");
  const source = sources.get(key);
  assert(source, "Unknown citation: " + url);
  return source;
}
for (const { file, body } of chapters) {
  assert(!/<(?:iframe|video|audio|img|script|source|object|embed)\b/i.test(body), file);
  for (const [line] of body.matchAll(/^.*::map.*$/gm)) assert(mapMarker(line), file + " " + line);
  marked.walkTokens(marked.lexer(body), (token) => {
    if (token.type === "image") {
      const name = /^diagram:([\w-]+)$/.exec(token.href)?.[1];
      assert(name && existsSync("src/diagrams/" + name + ".svg"), "Invalid diagram: " + token.href);
    }
    if (token.type !== "link") return;
    if (token.href.startsWith("/"))
      assert(routes.has(token.href.split("#")[0]), "Unknown link: " + token.href);
    else if (!token.href.startsWith("#")) lookup(token.href);
  });
}
const keys = new Set([...indexes.chapters.values()].map((item) => item.guide + "/" + item.order));
const problemOrders = new Set();
for (const [id, item] of indexes.troubleshooting) {
  insert(anchors, item.slug);
  insert(problemOrders, item.order);
  assert(keys.has(item.chapter), "Unknown chapter: " + id);
  if (item.map) mapView(item.map.page, item.map.zones);
  for (const [, href] of JSON.stringify(item).matchAll(/\]\(([^)]+)\)/g))
    assert(routes.has(href), "Unknown link: " + id + " " + href);
}
for (const { file, body } of chapters)
  for (const [, slug] of body.matchAll(/\]\(\/depannage#([^)]+)\)/g))
    assert(anchors.has(slug), "Unknown problem: " + file + " " + slug);
for (const group of ["glossary", "effects"]) {
  const entries = indexes[group];
  for (const item of entries.values()) {
    for (const id of item.related) assert(entries.has(id), "Missing related entry: " + id);
    for (const id of item.sources ?? []) assert(indexes.sources.has(id), "Missing source: " + id);
    for (const clip of [...(item.examples ?? []), ...(item.tutorials ?? [])]) {
      const source = lookup(clip.url);
      assert.equal(clip.author, source.author, clip.url);
    }
  }
}

for (const [id, source] of indexes.sources) {
  const url = new URL(source.url);
  assert(id.startsWith(source.platform + "-"), "Source prefix mismatch: " + id);
  if (source.platform === "youtube") assert.equal(source.url, "https://youtu.be/" + id.slice(8));
  if (source.platform === "tiktok")
    assert.equal(source.url, "https://www.tiktok.com/@" + source.author + "/video/" + id.slice(7));
  assert(!url.username && !url.password, "Credentials in source URL: " + id);
}
for (const file of globSync(
  "src/**/*.{avif,jpg,jpeg,png,gif,webp,mp4,webm,mov,m4a,opus,ogg,wav,mp3}",
)) {
  assert.fail("Unregistered media outside public/media: " + file);
}
const media = new Set();
const ids = new Set();
for (const credit of credits) {
  insert(ids, credit.id);
  assert(!/\b(?:NC|ND)\b/i.test(credit.license), "Unsupported license: " + credit.id);
  const host = new URL(credit.sourceUrl).hostname;
  assert(!/(^|\.)(youtube\.com|youtu\.be|tiktok\.com|ytimg\.com|tiktokcdn\.com)$/.test(host), host);
  for (const file of credit.files) {
    insert(media, file);
    assert(
      /^\/(?:media|og)\/[\w./-]+$/.test(file) &&
        !file.includes("..") &&
        existsSync("public" + file),
      "Missing media: " + file,
    );
  }
}
for (const file of globSync(
  "public/**/*.{avif,jpg,jpeg,png,gif,webp,mp4,webm,mov,m4a,opus,ogg,wav,mp3}",
)) {
  assert(media.has(file.slice(6)), "Missing credit: " + file);
}
for (const file of globSync("public/media/**/*")) {
  if (statSync(file).isFile()) assert(media.has(file.slice(6)), "Missing credit: " + file);
}
for (const file of globSync("src/diagrams/*.svg")) {
  assert(!/<(?:script|foreignObject|image)\b|\bon\w+\s*=|\bhref\s*=/i.test(read(file)), file);
}
console.log({
  routes: routes.size,
  chapters: chapters.length,
  effects: indexes.effects.size,
  sources: sources.size,
  media: media.size,
});
