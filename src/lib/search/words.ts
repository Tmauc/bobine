export function fold(text: string): string {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").replaceAll("’", "'").toLowerCase();
}

/** Light French stemming: plurals and the endings that separate a verb from its noun. */
function stem(word: string): string {
  const single = word.length > 3 ? word.replace(/[sx]$/, "") : word;
  return single.length > 4 ? single.replace(/(er|ez|e)$/, "") : single;
}

/** Comparable words of a text: no accents, no elision, no plural. */
export function words(text: string): string[] {
  const plain = fold(text).replace(/\b(qu|[cdjlmnst])'/g, "");
  return (plain.match(/[a-z0-9]+/g) ?? []).map(stem);
}

const EMPTY = new Set(
  words(
    "a ai au aux avec bien ce ces comment dans de des du elle en est et faire fait faut il je " +
      "la le les ma mais mes mon ne on ou pas plus pour pourquoi quand que quel quelle qui sa se " +
      "ses sur ta te tes ton trop tu un une va vais veux voit",
  ),
);

/** The words of a question that carry it. A question made only of small words keeps them all. */
export function queryWords(query: string): string[] {
  const all = words(query);
  const useful = all.filter((word) => !EMPTY.has(word));
  return useful.length ? useful : all;
}

type Row = number[];

/** Next row of the edit table: what it costs to turn `a[..i]` into each start of `b`. */
function nextRow(a: string, b: string, i: number, previous: Row, older: Row): Row {
  const current = [i];
  for (let j = 1; j <= b.length; j++) {
    const swap = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
    current[j] = Math.min(
      (previous[j] ?? 0) + 1,
      (current[j - 1] ?? 0) + 1,
      (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      swap ? (older[j - 2] ?? 0) + 1 : Infinity,
    );
  }
  return current;
}

/** Edits between two words, a swap of neighbours counting once. Stops early past `limit`. */
function within(a: string, b: string, limit: number): boolean {
  if (Math.abs(a.length - b.length) > limit) return false;
  let older: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = nextRow(a, b, i, previous, older);
    if (Math.min(...current) > limit) return false;
    [older, previous] = [previous, current];
  }
  return (previous[b.length] ?? 0) <= limit;
}

/** How well a known word answers a typed one, from 0 to 1. */
export function quality(typed: string, known: string): number {
  if (typed === known) return 1;
  if (typed.length < 2) return 0;
  if (known.startsWith(typed)) return 0.8;
  if (typed.length >= 4 && known.length >= 4) {
    if (typed.startsWith(known)) return 0.6;
    if (within(typed, known, typed.length >= 8 ? 2 : 1)) return 0.7;
    if (known.includes(typed)) return 0.3;
  }
  return 0;
}
