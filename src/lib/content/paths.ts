import { getCollection } from "astro:content";
import { rootPages } from "../../config/navigation";
import { goals } from "../../data/goals";
import { listChapters } from "./guides";
async function collectPaths() {
  const pages = ["/", ...rootPages, ...goals.map(({ slug }) => "/parcours/" + slug)];
  for (const { href } of await listChapters()) pages.push(href);
  for (const [collection, path] of [
    ["effects", "effets"],
    ["workshops", "ateliers"],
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
