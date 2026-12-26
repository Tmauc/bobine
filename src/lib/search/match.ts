import { fold, quality, queryWords, words } from "./words";

export { fold } from "./words";

export interface SearchEntry {
  readonly section: string;
  readonly kind: string;
  readonly title: string;
  readonly text: string;
  readonly href: string;
  /** Matched but not shown: section headings and the words a beginner would type. */
  readonly more?: string;
  /** Below 1 for entries that should only win on an exact question. */
  readonly boost?: number;
}

const WEIGHTS = [6, 4, 1.5] as const;

interface Index {
  fields: string[][][];
  vocabulary: Set<string>;
}
const indexes = new WeakMap<readonly SearchEntry[], Index>();

function indexOf(entries: readonly SearchEntry[]): Index {
  let index = indexes.get(entries);
  if (!index) {
    const fields = entries.map(({ title, more = "", text }) => [title, more, text].map(words));
    index = { fields, vocabulary: new Set(fields.flat(2)) };
    indexes.set(entries, index);
  }
  return index;
}

/** For one query word, what each entry's best field is worth, weighted by how rare the word is. */
function weigh(word: string, { fields, vocabulary }: Index): number[] {
  const close = new Map<string, number>();
  for (const known of vocabulary) {
    const value = quality(word, known);
    if (value) close.set(known, value);
  }
  const best = fields.map((entry) =>
    Math.max(
      ...entry.map(
        (field, rank) =>
          (WEIGHTS[rank] ?? 0) *
          field.reduce((top, known) => Math.max(top, close.get(known) ?? 0), 0),
      ),
    ),
  );
  const found = best.filter((value) => value > 0).length;
  const rarity = Math.log(1 + fields.length / (found || 1));
  return best.map((value) => value * rarity);
}

const HOW_TO = /^comment\s+((je|on)\s+)?[a-z]+(er|ir|re)\b/;
const COMPLAINT = /^(pourquoi|ma|mon|mes|je n'|je ne)\b/;

/** A "how do I" wants the guide of the gesture first, a complaint wants the troubleshooting. */
function lean(query: string): number {
  const asked = fold(query).trim();
  if (HOW_TO.test(asked)) return 0.4;
  return COMPLAINT.test(asked) ? 2 : 1;
}

/**
 * Best answers first. One or two words must all be found. A longer question may carry one word in
 * three that the site never uses. When nothing passes, the closest partial answers are shown.
 */
export function search(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  const asked = queryWords(query);
  if (asked.length === 0) return [];
  const index = indexOf(entries);
  const weights = asked.map((word) => weigh(word, index));
  const troubles = lean(query);
  const needed = asked.length <= 2 ? asked.length : Math.ceil(asked.length * 0.6);
  const ranked = entries
    .map((entry, at) => {
      const values = weights.map((list) => list[at] ?? 0);
      const found = values.filter((value) => value > 0).length;
      const total = values.reduce((sum, value) => sum + value, 0);
      const boost = (entry.boost ?? 1) * (entry.section === "depannage" ? troubles : 1);
      const rank = total * (found / asked.length) ** 2 * boost;
      return { entry, found, rank: rank + 1 / (100 + entry.title.length) };
    })
    .filter(({ found }) => found > 0)
    .sort((a, b) => b.rank - a.rank);
  const full = ranked.filter(({ found }) => found >= needed);
  return (full.length ? full : ranked).map(({ entry }) => entry);
}
