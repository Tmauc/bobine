import sharp from "sharp";
import { beforeAll, describe, expect, it } from "vitest";
import { still } from "../../src/data/stills";
import { createGradeTransform, VECTORSCOPE_SKIN_LINE, type RGB } from "../../src/lib/grade";
import {
  EXERCISES,
  lookOf,
  MARKS,
  readExercise,
  type Exercise,
} from "../../src/lib/lab/scopes/exercises";

const WIDTH = 240;

/** What the reader sees: the published picture, cropped, graded, in 8-bit values. */
async function measure(exercise: Exercise) {
  const file = sharp("public" + still(exercise.still).src);
  const { width, height } = await file.metadata();
  const [x, y, w, h] = exercise.crop ?? [0, 0, 1, 1];
  const { data } = await file
    .extract({
      left: Math.round(x * width),
      top: Math.round(y * height),
      width: Math.round(w * width),
      height: Math.round(h * height),
    })
    .resize(WIDTH)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const grade = createGradeTransform(lookOf(exercise));
  const pixels: { rgb: RGB; luma: number; third: number }[] = [];
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = grade([
      (data[i] ?? 0) / 255,
      (data[i + 1] ?? 0) / 255,
      (data[i + 2] ?? 0) / 255,
    ]);
    const rgb: RGB = [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    pixels.push({
      rgb,
      luma: 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2],
      third: Math.floor((((i / 3) % WIDTH) * 3) / WIDTH),
    });
  }
  return pixels;
}
type Pixels = Awaited<ReturnType<typeof measure>>;

const share = (pixels: Pixels, test: (pixel: Pixels[number]) => boolean) =>
  pixels.filter(test).length / pixels.length;
const thirds = (pixels: Pixels, test: (pixel: Pixels[number]) => boolean) =>
  [0, 1, 2].map((third) => share(pixels, (pixel) => pixel.third === third && test(pixel)));
function at(values: number[], quantile: number): number {
  return values.sort((a, b) => a - b)[Math.floor(quantile * (values.length - 1))] ?? 0;
}
const channel = (pixels: Pixels, index: 0 | 1 | 2, quantile: number) =>
  at(
    pixels.map(({ rgb }) => rgb[index]),
    quantile,
  );
/** Mean position on the vectorscope, centred on zero. */
function chroma(pixels: Pixels) {
  const sum = pixels.reduce(
    (total, { rgb, luma }) => ({
      x: total.x + (rgb[2] - luma) / 1.8556,
      y: total.y + (rgb[0] - luma) / 1.5748,
    }),
    { x: 0, y: 0 },
  );
  return { x: sum.x / pixels.length, y: sum.y / pixels.length };
}
const degrees = ({ x, y }: { x: number; y: number }) => (Math.atan2(y, x) * 180) / Math.PI;

describe("scope exercises tell the truth", () => {
  let all: Pixels[] = [];
  const shot = (number: number) => all[number - 1] ?? [];
  beforeAll(async () => {
    all = await Promise.all(EXERCISES.map(measure));
  });

  it("has ten exercises with three different choices", () => {
    expect(EXERCISES).toHaveLength(10);
    for (const { choices } of EXERCISES) expect(new Set(choices).size).toBe(3);
  });
  it("1: burns the sun, on the left only", () => {
    const [left = 0, middle = 0, right = 0] = thirds(shot(1), ({ rgb }) => MARKS.white(rgb));
    expect(left).toBeGreaterThan(0.005);
    expect(middle + right).toBeLessThan(left / 20);
  });
  it("2: keeps most dark pixels on the right", () => {
    const [left = 0, middle = 0, right = 0] = thirds(shot(2), ({ luma }) => luma < 50);
    expect(right).toBeGreaterThan(middle * 1.2);
    expect(middle).toBeGreaterThan(left);
  });
  it("3: loses nothing and stays in the lower half", () => {
    const lumas = shot(3).map(({ luma }) => luma);
    expect(at(lumas, 0.99)).toBeLessThan(128);
    expect(at(lumas, 0.001)).toBeGreaterThan(12);
  });
  it("4: crushes shadows and keeps the highlights", () => {
    expect(share(shot(4), ({ rgb }) => MARKS.black(rgb))).toBeGreaterThan(0.04);
    expect(share(shot(4), ({ rgb }) => MARKS.white(rgb))).toBe(0);
  });
  it("5: raises blue above green above red, from foot to top", () => {
    for (const quantile of [0.02, 0.5, 0.95]) {
      const [r, g, b] = ([0, 1, 2] as const).map((index) => channel(shot(5), index, quantile));
      expect(b).toBeGreaterThan(g ?? 0);
      expect(g).toBeGreaterThan(r ?? 0);
    }
  });
  it("6: lifts green in the shadows only", () => {
    const foot = channel(shot(6), 1, 0.02) - channel(shot(6), 0, 0.02);
    const top = channel(shot(6), 1, 0.98) - channel(shot(6), 0, 0.98);
    expect(foot).toBeGreaterThan(15);
    expect(Math.abs(top)).toBeLessThan(6);
  });
  it("7: clips the red channel alone", () => {
    const clipped = ([0, 1, 2] as const).map((index) =>
      share(shot(7), ({ rgb }) => rgb[index] >= 253),
    );
    expect(clipped[0]).toBeGreaterThan(0.01);
    expect(Math.max(clipped[1] ?? 1, clipped[2] ?? 1)).toBeLessThan(0.001);
  });
  it("8: leans between the yellow and red targets", () => {
    const { x, y } = chroma(shot(8));
    expect(Math.hypot(x, y)).toBeGreaterThan(15);
    expect(degrees({ x, y })).toBeGreaterThan(102);
    expect(degrees({ x, y })).toBeLessThan(175);
  });
  it("9: pushes the face to the green side of the skin line", async () => {
    const { start, end } = VECTORSCOPE_SKIN_LINE;
    const line = degrees({ x: end.x - start.x, y: end.y - start.y });
    const [exercise] = EXERCISES.slice(8);
    if (!exercise) throw new Error("Missing exercise");
    const before = chroma(await measure({ ...exercise, look: {} }));
    expect(degrees(chroma(shot(9))) - line).toBeGreaterThan(12);
    expect(Math.abs(degrees(before) - line)).toBeLessThan(8);
  });
  it("10: is dark with nothing lost", () => {
    const lumas = shot(10).map(({ luma }) => luma);
    expect(at(lumas, 0.95)).toBeLessThan(140);
    expect(share(shot(10), ({ rgb }) => MARKS.black(rgb) || MARKS.white(rgb))).toBe(0);
  });
  it("opens the shared exercise and stays in range", () => {
    expect([null, "3", "99", "0", "x"].map(readExercise)).toEqual([0, 2, 9, 0, 0]);
  });
});
