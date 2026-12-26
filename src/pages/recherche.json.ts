import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { guides } from "../config/navigation";
import { listChapters } from "../lib/content/guides";
import type { SearchEntry } from "../lib/search/match";
export const prerender = true;

export const GET: APIRoute = async () => {
  const chapters = (await listChapters()).map(
    ({ section, title, description, href }): SearchEntry => ({
      section,
      kind: "Chapitre, " + guides[section],
      title,
      text: description,
      href,
    }),
  );
  const effects = (await getCollection("effects")).map(({ data }): SearchEntry => ({
    section: "effets",
    kind: "Effet",
    title: data.name,
    text: `${data.nameEn}. ${data.summary}`,
    href: "/effets/" + data.slug,
  }));
  const terms = (await getCollection("glossary")).map(({ data }): SearchEntry => ({
    section: "glossaire",
    kind: "Glossaire",
    title: data.term,
    text: `${data.termEn}. ${data.definition}`,
    href: "/glossaire/" + data.slug,
  }));
  const creators = (await getCollection("creators")).map(({ data }): SearchEntry => ({
    section: "createurs",
    kind: "Créateur",
    title: data.name,
    text: data.bio,
    href: "/createurs/" + data.slug,
  }));
  return Response.json([...chapters, ...effects, ...terms, ...creators]);
};
