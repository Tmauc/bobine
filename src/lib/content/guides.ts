import { getCollection, type CollectionEntry } from "astro:content";
import { chapterSection } from "../../config/navigation";
import { chapterStill } from "../../data/stills";
import { typeset } from "./typeset";

const WORDS_PER_MINUTE = 200;

function minutes(body = ""): number {
  return Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE));
}

function describe({ data, body }: CollectionEntry<"chapters">) {
  const section = chapterSection(data.guide);
  return {
    ...data,
    title: typeset(data.title),
    description: typeset(data.description),
    section,
    href: `/${section}/${data.slug}`,
    minutes: minutes(body),
    still: chapterStill(data.guide, data.order),
  };
}
export type Chapter = ReturnType<typeof describe>;

/** The old glossary chapters redirect to /glossaire, see astro.config.mjs. */
const RETIRED = "glossaire";

/** Every chapter in reading order, montage first. */
export async function listChapters(): Promise<Chapter[]> {
  const entries = await getCollection("chapters");
  return entries
    .filter(({ data }) => data.slug !== RETIRED)
    .map(describe)
    .sort((a, b) => a.guide.localeCompare(b.guide) || a.order - b.order);
}
