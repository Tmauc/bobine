import { getCollection } from "astro:content";
import { rootPages } from "../../config/navigation";
import { goals } from "../../data/goals";
import { listChapters } from "./guides";
/** Every indexable page. Published in the site map, which the audience counter reads. */
export async function publicPaths() {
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
