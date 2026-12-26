import { getCollection, type CollectionEntry } from "astro:content";
import { chapterSection } from "../../config/navigation";
import { chapterStill } from "../../data/stills";
import { byReadingOrder } from "./tracks";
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
export type Chapter = ReturnType<typeof describe> & { number: number };

/** The old glossary chapters redirect to /glossaire, see astro.config.mjs. */
const RETIRED = "glossaire";

/** Every chapter in reading order, montage first. `number` is its place in its own guide. */
export async function listChapters(): Promise<Chapter[]> {
  const entries = await getCollection("chapters");
  const sorted = entries
    .filter(({ data }) => data.slug !== RETIRED)
    .map(describe)
    .sort(byReadingOrder);
  const counts = { editing: 0, grading: 0 };
  return sorted.map((chapter) => ({ ...chapter, number: ++counts[chapter.guide] }));
}
