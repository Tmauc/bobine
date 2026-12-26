import { LOOK_PRESETS, type Look } from "../grade";

/** Exposure, balance and contrast that bring the LogC3 plate to a finished picture. */
export const PLATE_LOOK: Look = {
  ...LOOK_PRESETS.neutral,
  gain: [3.8, 3.5, 2.95],
  gamma: [1.06, 1.06, 1.06],
  contrast: 1.12,
  pivot: 0.18,
  saturation: 1.1,
};
export const PLATE_INPUT = {
  input: { transfer: "logc3", gamut: "rec709" },
  toneMap: "shoulder",
} as const;
