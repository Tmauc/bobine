import { createGradeTransform, LOOK_PRESETS, type Look, type RGB } from "../../grade";
import { decimal } from "../dom";

/** A measured area: left, top, width, height, as fractions of the picture. */
type Area = readonly [number, number, number, number];
export type Patch = "grey" | "skin";
export const AREAS: Record<"reference" | "target", Record<Patch, Area>> = {
  reference: { grey: [0.53, 0.72, 0.06, 0.12], skin: [0.33, 0.4, 0.05, 0.15] },
  target: { grey: [0.21, 0.5, 0.08, 0.12], skin: [0.6, 0.5, 0.1, 0.15] },
};

const neutral = LOOK_PRESETS.neutral;
const even = (value: number): RGB => [value, value, value];
/** Changes that a gain, a gamma and a white balance can undo exactly. */
export const FAULTS = [
  { name: "Froid et sombre", look: { temperature: -0.45, gain: even(0.66) } },
  { name: "Trop vert", look: { tint: -0.4, gain: even(0.9) } },
  { name: "Chaud et délavé", look: { temperature: 0.4, gain: even(0.8), gamma: even(1.45) } },
].map(({ name, look }) => ({ name, look: { ...neutral, ...look } }));

/** One setting that brings the original picture back. */
export function solve(fault: Look): Look {
  const gamma = fault.gamma[0];
  return {
    ...neutral,
    gamma: even(1 / gamma),
    gain: even(fault.gain[0] ** (-1 / gamma)),
    temperature: -fault.temperature / gamma,
    tint: -fault.tint / gamma,
  };
}

/** Mean of the brighter half of an area, so hollows and lashes do not weigh in. RGB from 0 to 1. */
export function average(pixels: readonly RGB[], look: Look = neutral): RGB {
  const grade = createGradeTransform(look);
  const sorted = pixels.map(grade).sort((a, b) => luma(b) - luma(a));
  const kept = sorted.slice(0, Math.max(1, sorted.length >> 1));
  const mean = (index: 0 | 1 | 2) =>
    kept.reduce((sum, pixel) => sum + pixel[index], 0) / kept.length;
  return [mean(0), mean(1), mean(2)];
}

const luma = ([r, g, b]: RGB) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** Distance between two areas in points out of 100: level first, then colour on Cb and Cr. */
export function gap(reference: RGB, target: RGB) {
  const [from, to] = [luma(reference), luma(target)];
  const x = ((target[2] - to - (reference[2] - from)) / 1.8556) * 100;
  const y = ((target[0] - to - (reference[0] - from)) / 1.5748) * 100;
  return { level: (to - from) * 100, colour: Math.hypot(x, y), angle: Math.atan2(y, x) };
}

/** Six hues at their real angle on the vectorscope, in degrees. */
const HUES = [
  [-6, "le bleu"],
  [49, "le magenta"],
  [103, "le rouge"],
  [174, "le jaune"],
  [229, "le vert"],
  [283, "le cyan"],
] as const;

function hueName(angle: number): string {
  const degrees = (angle * 180) / Math.PI;
  const distance = (hue: number) => Math.abs(((degrees - hue + 540) % 360) - 180);
  return HUES.reduce((best, hue) => (distance(hue[0]) < distance(best[0]) ? hue : best))[1];
}

export function describeGap({ level, colour, angle }: ReturnType<typeof gap>): string {
  const points = (value: number) => {
    const text = decimal(Math.abs(value), 1);
    return `${text} point${Math.abs(value) >= 2 ? "s" : ""}`;
  };
  const light =
    Math.abs(level) < 0.5
      ? "Même niveau"
      : `${points(level)} trop ${level > 0 ? "clair" : "sombre"}`;
  const tint = colour < 0.5 ? "même couleur" : `${points(colour)} vers ${hueName(angle)}`;
  return `${light}, ${tint}`;
}

/** The exercise ends when the plans differ as they did before the fault, not when they match. */
export function describeMatch(wanted: RGB, current: RGB, untouched: RGB): string {
  const left = gap(untouched, current);
  // Half a point, the threshold under which describeGap already reads "the same".
  return Math.abs(left.level) < 0.5 && left.colour < 0.5
    ? "Écart d’origine retrouvé"
    : describeGap(gap(wanted, current));
}
