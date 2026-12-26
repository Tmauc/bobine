/** Internal links between chapters, effects and glossary terms, worked out from their own words. */

export interface TextPage {
  id: string;
  text: string;
}
export interface TermNames {
  id: string;
  names: readonly string[];
}

/** Lower case words without accents or plural marks. */
export function words(text: string): string[] {
  const plain = text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  return (plain.match(/[a-z0-9]+/g) ?? []).map((word) =>
    word.length > 3 ? word.replace(/[sx]$/, "") : word,
  );
}

function count(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

/** For each page, how many times it names each term it mentions. */
export function mentions(pages: readonly TextPage[], terms: readonly TermNames[]) {
  const phrases = terms.map(({ id, names }) => {
    const variants = names.map((name) => words(name.replace(/\(.*?\)/g, "")).join(" "));
    return { id, variants: [...new Set(variants)].filter((phrase) => phrase.length > 2) };
  });
  return new Map(
    pages.map((page) => {
      const text = ` ${words(page.text).join("  ")} `;
      const found = new Map<string, number>();
      for (const { id, variants } of phrases) {
        const total = variants.reduce(
          (sum, phrase) => sum + count(text, ` ${phrase.replaceAll(" ", "  ")} `),
          0,
        );
        if (total) found.set(id, total);
      }
      return [page.id, found] as const;
    }),
  );
}

type Vector = Map<string, number>;

/** TF-IDF vectors of unit length: a word found everywhere says nothing about a page. */
function vectors(pages: readonly TextPage[]) {
  const counts = pages.map((page) => {
    const tally: Vector = new Map();
    for (const word of words(page.text))
      if (word.length > 2) tally.set(word, (tally.get(word) ?? 0) + 1);
    return [page.id, tally] as const;
  });
  const spread: Vector = new Map();
  for (const [, tally] of counts)
    for (const word of tally.keys()) spread.set(word, (spread.get(word) ?? 0) + 1);
  return (id: string): Vector => {
    const tally = counts.find(([key]) => key === id)?.[1] ?? new Map<string, number>();
    const weighted = [...tally].map(
      ([word, n]) =>
        [word, (1 + Math.log(n)) * Math.log(pages.length / (spread.get(word) ?? 1))] as const,
    );
    const length = Math.hypot(...weighted.map(([, weight]) => weight)) || 1;
    return new Map(weighted.map(([word, weight]) => [word, weight / length]));
  };
}

function closeness(a: Vector, b: Vector): number {
  let sum = 0;
  for (const [word, weight] of a) sum += weight * (b.get(word) ?? 0);
  return sum;
}

/** For each page, every target ranked from the closest subject to the farthest. */
export function rank(pages: readonly TextPage[], targets: readonly TextPage[]) {
  const vector = vectors([...pages, ...targets]);
  const scored = targets.map((target) => [target.id, vector(target.id)] as const);
  return new Map(
    pages.map((page) => {
      const own = vector(page.id);
      const list = scored.map(([id, other]) => ({ id, score: closeness(own, other) }));
      return [page.id, list.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))] as const;
    }),
  );
}
