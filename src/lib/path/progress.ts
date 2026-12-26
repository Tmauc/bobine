type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const keyOf = (slug: string) => `bobine.path.${slug}.v1`;

/** Chapters ticked on a route. Missing, invalid or blocked storage reads as none. */
export function readDone(slug: string, storage?: Store): string[] {
  try {
    const value: unknown = JSON.parse((storage ?? localStorage).getItem(keyOf(slug)) ?? "[]");
    return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

/** Stores the ticked chapters, and leaves nothing behind once none is ticked. */
export function writeDone(slug: string, done: readonly string[], storage?: Store): void {
  try {
    const store = storage ?? localStorage;
    if (done.length) store.setItem(keyOf(slug), JSON.stringify(done));
    else store.removeItem(keyOf(slug));
  } catch {
    // Storage can be blocked: the boxes still work for this visit.
  }
}
