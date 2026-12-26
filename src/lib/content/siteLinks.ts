import { getCollection } from "astro:content";
import { listChapters } from "./guides";
import { mentions, rank, words, type TextPage } from "./links";

export interface Link {
  href: string;
  label: string;
}

/** Practice and review tracks talk about everything, so no effect belongs to them. */
const CATCH_ALL = "Progresser";
const MAX = { effectTerms: 6, chapterTerms: 10, chapterEffects: 12, termPages: 6 };
/** Below this closeness, a chapter and an effect have only small words in common. */
const RELATED = 0.08;
/** Effect types a grading chapter may own. Every other type belongs to editing. */
const GRADED = new Set(["couleur", "effet"]);
/** A chapter whose heading names the effect type wins a close call. */
const NAMED_IN_HEADING = 0.05;

async function loadPages() {
  const bodies = new Map(
    (await getCollection("chapters")).map(({ data, body }) => [`${data.guide}/${data.slug}`, body]),
  );
  const chapters = (await listChapters()).map((chapter) => ({
    id: chapter.href,
    label: chapter.title,
    track: chapter.track,
    guide: chapter.guide,
    // The heading says more about the subject than any sentence of the text.
    text: `${`${chapter.title} `.repeat(5)} ${bodies.get(`${chapter.guide}/${chapter.slug}`) ?? ""}`,
  }));
  const effects = (await getCollection("effects")).map(({ data }) => ({
    id: "/effets/" + data.slug,
    label: data.name,
    type: data.type,
    text: [
      `${data.name} `.repeat(3),
      data.nameEn,
      `${data.type} `.repeat(4),
      data.summary,
      data.when,
      data.shooting,
      ...data.steps,
    ].join(" "),
  }));
  const terms = (await getCollection("glossary")).map(({ data }) => ({
    id: "/glossaire/" + data.slug,
    label: data.term,
    names: [data.term, data.termEn],
  }));
  return { chapters, effects, terms };
}

type Pages = Awaited<ReturnType<typeof loadPages>>;

/** The one chapter each effect belongs to. */
function homes(chapters: Pages["chapters"], effects: Pages["effects"]) {
  const scores = rank(
    effects,
    chapters.filter(({ track }) => track !== CATCH_ALL),
  );
  const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  return new Map(
    effects.map((effect) => {
      const [type = ""] = words(effect.type);
      const scored = (scores.get(effect.id) ?? []).flatMap(({ id, score }) => {
        const chapter = byId.get(id);
        if (!chapter || (chapter.guide === "grading" && !GRADED.has(effect.type))) return [];
        const bonus = words(chapter.label).includes(type) ? NAMED_IN_HEADING : 0;
        return [{ id, score: score + bonus }];
      });
      return [effect.id, scored.sort((a, b) => b.score - a.score)[0]] as const;
    }),
  );
}

async function build() {
  const { chapters, effects, terms } = await loadPages();
  const named = mentions([...chapters, ...effects], terms);
  const uses = new Map<string, number>();
  for (const found of named.values())
    for (const term of found.keys()) uses.set(term, (uses.get(term) ?? 0) + 1);
  const labels = new Map(
    [...chapters, ...effects, ...terms].map(({ id, label }) => [id, label] as const),
  );
  const toLinks = (ids: readonly string[]): Link[] =>
    ids.map((href) => ({ href, label: labels.get(href) ?? href }));
  /** The rarest terms of a page say the most about it. */
  const termsOf = (page: TextPage, max: number) =>
    toLinks(
      [...(named.get(page.id)?.keys() ?? [])]
        .sort((a, b) => (uses.get(a) ?? 0) - (uses.get(b) ?? 0) || a.localeCompare(b))
        .slice(0, max),
    );
  const pagesOf = (term: string, pages: readonly TextPage[]) =>
    toLinks(
      pages
        .map(({ id }) => ({ id, times: named.get(id)?.get(term) ?? 0 }))
        .filter(({ times }) => times > 0)
        .sort((a, b) => b.times - a.times)
        .slice(0, MAX.termPages)
        .map(({ id }) => id),
    );
  const closest = rank(chapters, effects);
  const belongs = homes(chapters, effects);
  const chapterEffects = (chapter: string) => {
    const own = effects
      .filter(({ id }) => belongs.get(id)?.id === chapter)
      .sort((a, b) => (belongs.get(b.id)?.score ?? 0) - (belongs.get(a.id)?.score ?? 0));
    const near = (closest.get(chapter) ?? []).filter(({ score }) => score >= RELATED).slice(0, 4);
    const chosen = own.length ? own : near;
    return toLinks(chosen.slice(0, MAX.chapterEffects).map(({ id }) => id));
  };
  return {
    effect: new Map(
      effects.map((effect) => [
        effect.id,
        {
          chapter: toLinks([belongs.get(effect.id)?.id ?? ""].filter(Boolean)),
          terms: termsOf(effect, MAX.effectTerms),
        },
      ]),
    ),
    chapter: new Map(
      chapters.map((chapter) => [
        chapter.id,
        { effects: chapterEffects(chapter.id), terms: termsOf(chapter, MAX.chapterTerms) },
      ]),
    ),
    term: new Map(
      terms.map((term, index) => [
        term.id,
        {
          chapters: pagesOf(term.id, chapters),
          effects: pagesOf(term.id, effects),
          // A ring through the whole glossary, so that no term is left without a way in.
          neighbours: toLinks(
            [terms.at(index - 1), terms[(index + 1) % terms.length]].flatMap((item) =>
              item ? [item.id] : [],
            ),
          ),
        },
      ]),
    ),
  };
}

let cached: ReturnType<typeof build> | undefined;
export function siteLinks() {
  if (import.meta.env.DEV) return build();
  return (cached ??= build());
}
