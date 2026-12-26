import { getCollection } from "astro:content";
import { guides, labPath, labTools, type LabToolId } from "../../config/navigation";
import hints from "../../data/search-hints.json" with { type: "json" };
import { listChapters } from "../content/guides";
import { listProblems } from "../content/troubleshooting";
import { listWorkshops } from "../content/workshops";
import { screenMaps } from "../screen/maps";
import { listRoutes } from "../path/routes";
import type { SearchEntry } from "./match";

const words: Partial<Record<string, string>> = hints;
const headings = (body = "") => Array.from(body.matchAll(/^##+ (.+)$/gm), ([, title]) => title);

async function chapterEntries(): Promise<SearchEntry[]> {
  const bodies = new Map(
    (await getCollection("chapters")).map(({ data, body }) => [data.guide + data.slug, body]),
  );
  return (await listChapters()).map(({ section, guide, slug, title, description, href }) => ({
    section,
    kind: "Chapitre, " + guides[section],
    title,
    text: description,
    href,
    more: headings(bodies.get(guide + slug)).join(". "),
  }));
}

async function collectionEntries(): Promise<SearchEntry[]> {
  const effects = (await getCollection("effects")).map(({ data }) => ({
    section: "effets",
    kind: "Effet",
    title: data.name,
    text: `${data.nameEn}. ${data.summary}`,
    href: "/effets/" + data.slug,
  }));
  const terms = (await getCollection("glossary")).map(({ data }) => ({
    section: "glossaire",
    kind: "Glossaire",
    title: data.term,
    text: `${data.termEn}. ${data.definition}`,
    href: "/glossaire/" + data.slug,
    boost: 0.8,
  }));
  const creators = (await getCollection("creators")).map(({ data }) => ({
    section: "createurs",
    kind: "Créateur",
    title: data.name,
    text: data.bio,
    href: "/createurs/" + data.slug,
  }));
  const functions = (await getCollection("resolve-features")).map(({ data }) => ({
    section: "gratuit-ou-studio",
    kind: "Gratuit ou Studio",
    title: data.name,
    text: `${data.nameEn}. ${data.availability === "studio" ? "Studio" : "Gratuit"}`,
    href: "/gratuit-ou-studio?q=" + encodeURIComponent(data.name),
    boost: 0.6,
  }));
  return [...effects, ...terms, ...creators, ...functions];
}

async function pageEntries(): Promise<SearchEntry[]> {
  const routes = (await listRoutes()).map(({ slug, title, text, audience, section }) => ({
    section,
    kind: "Parcours",
    title,
    text: `${text} ${audience}`,
    href: "/parcours/" + slug,
  }));
  const workshops = (await listWorkshops()).map((item) => ({
    section: "ateliers",
    kind: "Atelier",
    title: item.title,
    text: `${item.description} ${item.result}`,
    href: item.href,
    boost: 0.8,
  }));
  const tools = (Object.keys(labTools) as LabToolId[]).map((id) => ({
    section: "labo",
    kind: "Labo",
    title: labTools[id].title,
    text: labTools[id].text,
    href: labPath(id),
    boost: 0.8,
  }));
  const problems = (await listProblems()).map(({ problem, words, href }) => ({
    section: "depannage",
    kind: "Dépannage",
    title: problem,
    text: "La cause la plus probable, un geste, et comment vérifier.",
    more: words,
    href,
  }));
  const screens = screenMaps.map((map) => ({
    section: "ecran",
    kind: "Se repérer",
    title: map.title,
    text: map.summary,
    more: map.zones.map(({ en, fr }) => `${en}, ${fr}`).join(". "),
    href: "/ecran#" + map.id,
    boost: 0.6,
  }));
  const studio = {
    section: "gratuit-ou-studio",
    kind: "Page",
    title: "Gratuit ou Studio",
    text: "Ai-je besoin de DaVinci Resolve Studio, la version payante ?",
    href: "/gratuit-ou-studio",
  };
  return [...routes, ...workshops, ...tools, ...problems, ...screens, studio];
}

/** Everything the site search looks into. */
export async function buildSearchIndex(): Promise<SearchEntry[]> {
  const all = [
    ...(await chapterEntries()),
    ...(await collectionEntries()),
    ...(await pageEntries()),
  ];
  return all.map((entry) => {
    const more = [entry.more, words[entry.href]].filter(Boolean).join(". ");
    return more ? { ...entry, more } : entry;
  });
}
