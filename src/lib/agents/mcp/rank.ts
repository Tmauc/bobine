const STOP_WORDS = new Set(
  "a au aux avec ce comment dans de des du en et faire je la le les ma mes mon ou par pour que qui sur ta tes ton un une the to how of".split(
    " ",
  ),
);

export const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const words = (text: string) =>
  normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word))
    // A crude plural rule is enough for French titles.
    .map((word) => (word.length > 3 ? word.replace(/[sx]$/, "") : word));

/** Keeps the items sharing words with the query, best first. Titles weigh more than summaries. */
export function rank<T>(items: T[], query: string, fields: (item: T) => [string, number][]) {
  const wanted = Array.from(new Set(words(query)));
  return items
    .map((item) => {
      const scored = fields(item).map(([text, weight]) => ({ text: words(text), weight }));
      const score = wanted.reduce((sum, word) => {
        const found = scored.filter(({ text }) => text.some((other) => other.startsWith(word)));
        // A word found anywhere counts first, so that matching more words beats repeating one.
        return sum + (found.length ? 10 + Math.max(...found.map(({ weight }) => weight)) : 0);
      }, 0);
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
