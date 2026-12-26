import { clamp, dot, LUMA } from "./vector";
import type { RGB } from "./vector";

export interface DensityPlot {
  readonly width: number;
  readonly height: number;
  /** Row-major with the bottom row first. */
  readonly counts: Uint32Array;
}

export interface ScopeFrame {
  readonly sampleCount: number;
  readonly waveform: DensityPlot;
  readonly parade: readonly [DensityPlot, DensityPlot, DensityPlot];
  readonly vectorscope: DensityPlot;
  /** Full-range bins for Y′, R′, G′ and B′. */
  readonly histogram: readonly [Uint32Array, Uint32Array, Uint32Array, Uint32Array];
}

const levelCount = 256;
const vectorSize = 128;
const lumaOfBytes = (r: number, g: number, b: number): number =>
  LUMA[0] * r + LUMA[1] * g + LUMA[2] * b;

// Full-range BT.709 Cb/Cr, mapped from [-0.5, 0.5] to [0, 1] on each axis.
// https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en
const cb = (b: number, y: number): number => (b - y) / 1.8556 + 0.5;
const cr = (r: number, y: number): number => (r - y) / 1.5748 + 0.5;

function vectorPoint(rgb: RGB) {
  const y = dot(rgb, LUMA);
  return { x: cb(rgb[2], y), y: cr(rgb[0], y) };
}

const target = (id: string, rgb: RGB) => ({ id, rgb, ...vectorPoint(rgb) });

/** Targets for 75% amplitude RGB bars. */
export const VECTORSCOPE_TARGETS = [
  target("red", [0.75, 0, 0]),
  target("yellow", [0.75, 0.75, 0]),
  target("green", [0, 0.75, 0]),
  target("cyan", [0, 0.75, 0.75]),
  target("blue", [0, 0, 0.75]),
  target("magenta", [0.75, 0, 0.75]),
] as const;

const skin = vectorPoint([0.75, 0.5, 0.37]);
const skinLength = Math.hypot(skin.x - 0.5, skin.y - 0.5);

/** Illustrative hue guide, extending from neutral chroma. */
export const VECTORSCOPE_SKIN_LINE = {
  start: { x: 0.5, y: 0.5 },
  end: {
    x: 0.5 + ((skin.x - 0.5) * 0.45) / skinLength,
    y: 0.5 + ((skin.y - 0.5) * 0.45) / skinLength,
  },
};

function density(width: number, height: number): DensityPlot {
  return { width, height, counts: new Uint32Array(width * height) };
}

function increment(counts: Uint32Array, index: number): void {
  counts[index] = (counts[index] ?? 0) + 1;
}

/** Measure display-encoded RGBA8 pixels. Fully transparent pixels are excluded. */
export function analyzeScopes(
  pixels: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
): ScopeFrame {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 0 ||
    height < 0 ||
    pixels.length !== width * height * 4
  )
    throw new RangeError("Invalid RGBA dimensions");

  const columns = Math.max(1, Math.min(128, width));
  const waveform = density(columns, levelCount);
  const parade = [
    density(columns, levelCount),
    density(columns, levelCount),
    density(columns, levelCount),
  ] as const;
  const vectorscope = density(vectorSize, vectorSize);
  const histogram = [
    new Uint32Array(levelCount),
    new Uint32Array(levelCount),
    new Uint32Array(levelCount),
    new Uint32Array(levelCount),
  ] as const;
  let sampleCount = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (!pixels[i + 3]) continue;
    const r = pixels[i] ?? 0;
    const g = pixels[i + 1] ?? 0;
    const b = pixels[i + 2] ?? 0;
    const y = lumaOfBytes(r, g, b);
    const level = Math.round(y);
    const column = Math.floor((((i / 4) % width) * columns) / width);
    const vx = Math.round(clamp(cb(b / 255, y / 255)) * (vectorSize - 1));
    const vy = Math.round(clamp(cr(r / 255, y / 255)) * (vectorSize - 1));
    increment(waveform.counts, level * columns + column);
    increment(parade[0].counts, r * columns + column);
    increment(parade[1].counts, g * columns + column);
    increment(parade[2].counts, b * columns + column);
    increment(vectorscope.counts, vy * vectorSize + vx);
    increment(histogram[0], level);
    increment(histogram[1], r);
    increment(histogram[2], g);
    increment(histogram[3], b);
    sampleCount++;
  }
  return { sampleCount, waveform, parade, vectorscope, histogram };
}
