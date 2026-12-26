import { getCollection } from "astro:content";
export const guides = { montage: "Montage", etalonnage: "Étalonnage" };
export const sections = {
  ...guides,
  effets: "Effets",
  glossaire: "Glossaire",
  createurs: "Créateurs",
  ressources: "Ressources",
};
export const information = {
  sources: "Sources",
  credits: "Crédits",
  "mentions-legales": "Mentions légales",
  confidentialite: "Confidentialité",
};

export function chapterSection(guide: "editing" | "grading") {
  return guide === "editing" ? "montage" : "etalonnage";
}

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
