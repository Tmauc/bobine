import { LOOK_PRESETS, parseLook } from "./look";
import type { Look } from "./look";

const storageKey = "raccord.look.v1";

/** Return a neutral look for missing, invalid or inaccessible storage. */
export function readLook(storage?: Pick<Storage, "getItem">, key = storageKey): Look {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(key);
    if (raw !== null) return parseLook(JSON.parse(raw)) ?? LOOK_PRESETS.neutral;
  } catch {
    return LOOK_PRESETS.neutral;
  }
  return LOOK_PRESETS.neutral;
}

/** Return whether a validated look could be stored. */
export function writeLook(
  look: Look,
  storage?: Pick<Storage, "setItem">,
  key = storageKey,
): boolean {
  const value = parseLook(look);
  if (value === null) return false;
  try {
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
