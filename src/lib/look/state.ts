import { LOOK_PRESETS, readLook, writeLook, type Look } from "../grade";

const CHANGE = "bobine:look";
const neutral = JSON.stringify(LOOK_PRESETS.neutral);

export function isNeutral(look: Look): boolean {
  return JSON.stringify(look) === neutral;
}

export function saveLook(look: Look): void {
  writeLook(look);
  document.dispatchEvent(new CustomEvent(CHANGE));
}

/** Report the stored look now, then after each change in this tab or another one. */
export function onLook(listener: (look: Look) => void): void {
  const report = () => {
    listener(readLook());
  };
  document.addEventListener(CHANGE, report);
  window.addEventListener("storage", report);
  report();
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
