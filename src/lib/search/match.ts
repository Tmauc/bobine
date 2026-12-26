export interface SearchEntry {
  readonly section: string;
  readonly kind: string;
  readonly title: string;
  readonly text: string;
  readonly href: string;
}

export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("’", "'")
    .toLowerCase();
}

function score({ title, text }: SearchEntry, words: readonly string[]): number {
  const name = fold(title);
  const body = fold(text);
  let total = 0;
  for (const word of words) {
    if (name.startsWith(word)) total += 6;
    else if (name.includes(" " + word)) total += 4;
    else if (name.includes(word)) total += 2;
    else if (body.includes(word)) total += 1;
    else return 0;
  }
  return total + 1 / (1 + name.length);
}

/** Entries holding every word of the query, best title match first. */
export function search(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return entries
    .map((entry) => ({ entry, rank: score(entry, words) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map(({ entry }) => entry);
}
