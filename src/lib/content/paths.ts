import { getCollection } from "astro:content";
import { sections, information, chapterSection } from "../../config/navigation";
async function collectPaths() {
  const pages = ["/", ...Object.keys({ ...sections, ...information }).map((key) => "/" + key)];
  for (const entry of await getCollection("chapters")) {
    pages.push("/" + chapterSection(entry.data.guide) + "/" + entry.data.slug);
  }
  for (const [collection, path] of [
    ["effects", "effets"],
    ["glossary", "glossaire"],
    ["creators", "createurs"],
  ] as const) {
    for (const entry of await getCollection(collection))
      pages.push("/" + path + "/" + entry.data.slug);
  }
  const unique = new Set(pages);
  if (unique.size !== pages.length) throw Error("Duplicate public path");
  return unique;
}
let productionPaths: ReturnType<typeof collectPaths> | undefined;
export function publicPaths() {
  if (import.meta.env.DEV) return collectPaths();
  return (productionPaths ??= collectPaths());
}
