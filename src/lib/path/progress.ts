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

/** Changes one chapter only: another tab may have ticked others since this page opened. */
export function setDone(slug: string, key: string, done: boolean, storage?: Store): void {
  const others = readDone(slug, storage).filter((item) => item !== key);
  writeDone(slug, done ? [...others, key] : others, storage);
}

/** Reports the ticked chapters now, after a change in another tab and on return to this page. */
export function watchDone(slug: string, show: (done: readonly string[]) => void): void {
  const report = () => {
    show(readDone(slug));
  };
  window.addEventListener("storage", report);
  window.addEventListener("pageshow", ({ persisted }) => {
    if (persisted) report();
  });
  report();
}
