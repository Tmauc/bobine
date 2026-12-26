// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { LOOK_PRESETS, type Look } from "../../src/lib/grade";
import { currentLook, onLook, saveLook } from "../../src/lib/look/state";

const storage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
afterEach(() => {
  if (storage) Object.defineProperty(globalThis, "localStorage", storage);
});

it("keeps the look on screen when the browser refuses to store it", () => {
  const seen: [Look, boolean][] = [];
  onLook((look, _shared, kept) => {
    seen.push([look, kept]);
  });
  const stored = { ...LOOK_PRESETS.neutral, contrast: 1.3 };
  saveLook(stored);
  expect(seen.at(-1)).toEqual([stored, true]);

  // What a browser does when site data is blocked.
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() {
      throw new DOMException("Denied", "SecurityError");
    },
  });
  const refused = { ...LOOK_PRESETS.neutral, contrast: 1.5 };
  saveLook(refused);
  expect(seen.at(-1)).toEqual([refused, false]);
  expect(currentLook()).toEqual(refused);
});
