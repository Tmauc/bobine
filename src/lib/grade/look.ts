import { clamp } from "./vector";
import type { RGB } from "./vector";

export interface Look {
  readonly version: 1;
  readonly lift: RGB;
  readonly gamma: RGB;
  readonly gain: RGB;
  readonly offset: RGB;
  readonly contrast: number;
  readonly pivot: number;
  readonly saturation: number;
  readonly temperature: number;
  readonly tint: number;
  readonly subtractiveSaturation: number;
}

const vectorLimits = {
  lift: [-0.5, 0.5],
  gamma: [0.25, 4],
  gain: [0, 4],
  offset: [-0.5, 0.5],
} as const;

const scalarLimits = {
  contrast: [0, 4],
  pivot: [0, 1],
  saturation: [0, 3],
  temperature: [-1, 1],
  tint: [-1, 1],
  subtractiveSaturation: [0, 1],
} as const;

export const LOOK_LIMITS = { ...vectorLimits, ...scalarLimits };

const zero = [0, 0, 0] as const;
const one = [1, 1, 1] as const;

export const LOOK_PRESETS = {
  neutral: {
    version: 1,
    lift: zero,
    gamma: one,
    gain: one,
    offset: zero,
    contrast: 1,
    pivot: 0.18,
    saturation: 1,
    temperature: 0,
    tint: 0,
    subtractiveSaturation: 0,
  },
  warm: {
    version: 1,
    lift: zero,
    gamma: [1.08, 1.02, 0.96],
    gain: one,
    offset: zero,
    contrast: 1.1,
    pivot: 0.18,
    saturation: 0.96,
    temperature: 0.24,
    tint: 0.04,
    subtractiveSaturation: 0.1,
  },
  cool: {
    version: 1,
    lift: [0, 0.015, 0.028],
    gamma: one,
    gain: [0.94, 1.02, 1.09],
    offset: zero,
    contrast: 1.15,
    pivot: 0.18,
    saturation: 0.8,
    temperature: -0.16,
    tint: -0.06,
    subtractiveSaturation: 0.08,
  },
  monochrome: {
    version: 1,
    lift: zero,
    gamma: one,
    gain: one,
    offset: zero,
    contrast: 1.22,
    pivot: 0.18,
    saturation: 0,
    temperature: 0,
    tint: 0,
    subtractiveSaturation: 0,
  },
} as const satisfies Record<string, Look>;

const fields = new Set(["version", ...Object.keys(LOOK_LIMITS)]);

function numberIn(value: unknown, [min, max]: readonly [number, number]): number {
  if (typeof value !== "number" || !Number.isFinite(value))
    throw new TypeError("Invalid look number");
  return clamp(value, min, max);
}

function vectorIn(value: unknown, key: keyof typeof vectorLimits): RGB {
  if (!Array.isArray(value) || value.length !== 3) throw new TypeError("Invalid look vector");
  const bounds = vectorLimits[key];
  return [numberIn(value[0], bounds), numberIn(value[1], bounds), numberIn(value[2], bounds)];
}

/** Reject malformed look data. Clamp finite numbers into the documented ranges. */
export function parseLook(value: unknown): Look | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if (!("version" in value) || value.version !== 1) return null;
  const keys = Object.keys(value);
  if (keys.length !== fields.size || keys.some((key) => !fields.has(key))) return null;

  const input = value as Record<string, unknown>;
  try {
    return {
      version: 1,
      lift: vectorIn(input.lift, "lift"),
      gamma: vectorIn(input.gamma, "gamma"),
      gain: vectorIn(input.gain, "gain"),
      offset: vectorIn(input.offset, "offset"),
      contrast: numberIn(input.contrast, scalarLimits.contrast),
      pivot: numberIn(input.pivot, scalarLimits.pivot),
      saturation: numberIn(input.saturation, scalarLimits.saturation),
      temperature: numberIn(input.temperature, scalarLimits.temperature),
      tint: numberIn(input.tint, scalarLimits.tint),
      subtractiveSaturation: numberIn(
        input.subtractiveSaturation,
        scalarLimits.subtractiveSaturation,
      ),
    };
  } catch {
    return null;
  }
}
