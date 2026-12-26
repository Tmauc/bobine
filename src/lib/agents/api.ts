import { chapterSection } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";
import type { CollectionName } from "./api-schemas";
import type { Library } from "./library";
import { canonicalUrl, type Doc } from "./markdown";
import { absolute, markdownPath } from "./urls";

export const API_VERSION = "1.0.0";

const DESCRIPTIONS: Record<CollectionName, string> = {
  chapters: "Chapitres des guides montage et étalonnage, sans le texte (suivre markdownUrl).",
  effects: "Effets et leurs recettes.",
  workshops: "Ateliers pratiques : matériel, fichiers, étapes et critères.",
  glossary: "Termes français et anglais.",
  creators: "Créateurs cités.",
  sources: "Vidéos et documentation étudiées.",
  "resolve-features": "Fonctions de DaVinci Resolve, gratuites ou Studio, avec la page citée.",
  search: "Index de recherche de toutes les pages.",
};
export const COLLECTIONS = Object.entries(DESCRIPTIONS) as [CollectionName, string][];

const pages = (path: string) => ({
  pageUrl: absolute(path),
  markdownUrl: absolute(markdownPath(path)),
});

function items(library: Library, docs: Doc[]): Record<CollectionName, object[]> {
  return {
    chapters: library.chapters.map(({ body: _, ...chapter }) => ({
      ...chapter,
      ...pages(`/${chapterSection(chapter.guide)}/${chapter.slug}`),
    })),
    effects: library.effects.map((item) => ({ ...item, ...pages("/effets/" + item.slug) })),
    workshops: library.workshops.map((item) => ({ ...item, ...pages("/ateliers/" + item.slug) })),
    glossary: library.glossary.map((item) => ({ ...item, ...pages("/glossaire/" + item.slug) })),
    creators: library.creators.map((item) => ({ ...item, ...pages("/createurs/" + item.slug) })),
    sources: library.sources,
    "resolve-features": library.features,
    search: docs.map((doc) => ({
      pageUrl: canonicalUrl(doc),
      markdownUrl: absolute(markdownPath(doc.path)),
      kind: doc.kind,
      title: doc.title,
      summary: doc.summary,
      keywords: doc.keywords ?? [],
    })),
  };
}

export const apiUrl = (file: string) => absolute(`/api/v1/${file}.json`);

/** File name without extension to payload, for everything under /api/v1. */
export function apiPayloads(library: Library, docs: Doc[]) {
  const all = items(library, docs);
  const collections = COLLECTIONS.map(([name, description]) => ({
    name,
    description,
    count: all[name].length,
    url: apiUrl(name),
    schema: apiUrl("schemas/" + name),
  }));
  const index = {
    name: SITE_CONFIG.name,
    version: API_VERSION,
    updated: library.chapters
      .map(({ updated }) => updated)
      .sort()
      .at(-1),
    documentation: absolute("/agents"),
    openapi: apiUrl("openapi"),
    collections,
  };
  const files = collections.map(
    ({ name, count }) => [name, { version: API_VERSION, count, items: all[name] }] as const,
  );
  return Object.fromEntries<object>([["index", index], ...files]);
}
