import { LOOK_PRESETS, parseLook, type Look } from "../grade/look";
import { readLook, writeLook } from "../grade/storage";

const CHANGE = "bobine:look";
const SHARED = "bobine.look.site.v1";
const neutral = JSON.stringify(LOOK_PRESETS.neutral);

export function isNeutral(look: Look): boolean {
  return JSON.stringify(look) === neutral;
}

/** The last look the browser refused to store: it lives as long as this page. */
let unsaved: Look | undefined;

export const currentLook = (): Look => unsaved ?? readLook();

export function saveLook(look: Look): void {
  unsaved = writeLook(look) ? undefined : (parseLook(look) ?? unsaved);
  document.dispatchEvent(new CustomEvent(CHANGE));
}

function isShared(): boolean {
  try {
    return localStorage.getItem(SHARED) === "1";
  } catch {
    return false;
  }
}

/** The visitor's explicit choice to grade the pictures of the whole site. */
export function shareLook(on: boolean): void {
  try {
    if (on) localStorage.setItem(SHARED, "1");
    else localStorage.removeItem(SHARED);
  } catch {
    // Storage can be blocked: the look then stays in the lab.
  }
  document.dispatchEvent(new CustomEvent(CHANGE));
}

/** Report the lab look now, then after each change in this tab or another one. */
export function onLook(listener: (look: Look, shared: boolean, kept: boolean) => void): void {
  const report = () => {
    listener(currentLook(), isShared(), !unsaved);
  };
  document.addEventListener(CHANGE, report);
  window.addEventListener("storage", report);
  report();
}

/** The look the site pictures wear: neutral until the visitor asks for theirs. */
export function onSiteLook(listener: (look: Look) => void): void {
  onLook((look, shared) => {
    listener(shared ? look : LOOK_PRESETS.neutral);
  });
}

/** Stack the visitor's look on top of a technical grade. */
export function composeLook(base: Look, user: Look): Look {
  const each = (
    key: "lift" | "gamma" | "gain" | "offset",
    join: (a: number, b: number) => number,
  ) => [0, 1, 2].map((i) => join(base[key][i] ?? 0, user[key][i] ?? 0)) as [number, number, number];
  const add = (a: number, b: number) => a + b;
  const multiply = (a: number, b: number) => a * b;
  return {
    version: 1,
    lift: each("lift", add),
    offset: each("offset", add),
    gamma: each("gamma", multiply),
    gain: each("gain", multiply),
    contrast: base.contrast * user.contrast,
    pivot: base.pivot,
    saturation: base.saturation * user.saturation,
    temperature: base.temperature + user.temperature,
    tint: base.tint + user.tint,
    subtractiveSaturation: Math.max(base.subtractiveSaturation, user.subtractiveSaturation),
  };
}
