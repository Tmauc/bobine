const STOP_WORDS = new Set(
  "a au aux avec ce comment dans de des du en et faire je la le les ma mes mon ou par pour que qui sur ta tes ton un une the to how of".split(
    " ",
  ),
);
/** Enough for an intent. Each word is looked for in the whole index, within 10 ms of CPU. */
const MAX_WORDS = 12;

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

const STOPPED = new RegExp(` (?:${Array.from(STOP_WORDS).join("|")})(?![a-z0-9])`, "g");

/** Normalizes every text in one pass, far cheaper than one by one. Each word follows a space. */
const spaced = (texts: string[]) =>
  normalize(" " + texts.join("\n "))
    .replace(/[^a-z0-9 \n]/g, " ")
    .replace(STOPPED, "")
    .split("\n");

/** Keeps the items sharing words with the query, best first. Titles weigh more than summaries. */
export function rank<T>(items: T[], query: string, fields: (item: T) => [string, number][]) {
  const wanted = Array.from(new Set(words(query))).slice(0, MAX_WORDS);
  const listed = items.map((item) => ({ item, scored: fields(item) }));
  const texts = spaced(
    listed.flatMap(({ scored }) => scored.map(([text]) => text.replaceAll("\n", " "))),
  );
  let next = 0;
  return listed
    .map(({ item, scored }) => {
      const found = scored.map(([, weight]) => ({ text: texts[next++] ?? "", weight }));
      const score = wanted.reduce((sum, word) => {
        const best = found.reduce(
          (most, { text, weight }) => (text.includes(" " + word) ? Math.max(most, weight) : most),
          0,
        );
        // A word found anywhere counts first, so that matching more words beats repeating one.
        return sum + (best && 10 + best);
      }, 0);
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
