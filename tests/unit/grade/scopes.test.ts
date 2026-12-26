import { describe, expect, it } from "vitest";
import { fitDensity } from "../../../src/lib/grade/scope-raster";
import { analyzeScopes, VECTORSCOPE_SKIN_LINE, VECTORSCOPE_TARGETS } from "../../../src/lib/grade";

function index(x: number, y: number, size: number): number {
  return Math.round(y * (size - 1)) * size + Math.round(x * (size - 1));
}

describe("scopes on real RGBA samples", () => {
  it.each([
    ["red", 191, 0, 0, 0.414186, 0.87451],
    ["yellow", 191, 191, 0, 0.12549, 0.53435],
    ["green", 0, 191, 0, 0.2113, 0.1598],
    ["cyan", 0, 191, 191, 0.585814, 0.12549],
    ["blue", 0, 0, 191, 0.87451, 0.46565],
    ["magenta", 191, 0, 191, 0.7887, 0.8402],
  ] as const)("puts a %s bar near its target", (name, r, g, b, x, y) => {
    const { vectorscope } = analyzeScopes(Uint8Array.from([r, g, b, 255, r, g, b, 255]), 2, 1);
    const { counts, width } = vectorscope;
    expect(counts[index(x, y, width)]).toBe(2);
    const target = VECTORSCOPE_TARGETS.find(({ id }) => id === name);
    expect(target?.x).toBeCloseTo(x, 2);
    expect(target?.y).toBeCloseTo(y, 2);
  });

  it("keeps a neutral ramp at the centre and marks the warm quadrant", () => {
    const { vectorscope } = analyzeScopes(
      Uint8ClampedArray.from([0, 0, 0, 255, 137, 137, 137, 255, 255, 255, 255, 255]),
      3,
      1,
    );
    expect(vectorscope.counts[index(0.5, 0.5, vectorscope.width)]).toBe(3);
    expect(VECTORSCOPE_SKIN_LINE.start).toEqual({ x: 0.5, y: 0.5 });
    expect(VECTORSCOPE_SKIN_LINE.end.x).toBeLessThan(0.5);
    expect(VECTORSCOPE_SKIN_LINE.end.y).toBeGreaterThan(0.5);
  });

  it("counts luma and RGB in their own bins and skips transparent pixels", () => {
    const rgb = Uint8Array.from([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 0, 0, 0, 255, 0]);
    const { sampleCount, waveform, parade, histogram } = analyzeScopes(rgb, 2, 2);
    expect(sampleCount).toBe(2);
    expect(waveform.counts[54 * 2]).toBe(1);
    expect(waveform.counts[182 * 2 + 1]).toBe(1);
    expect(parade[0].counts[255 * 2]).toBe(1);
    expect(parade[1].counts[255 * 2 + 1]).toBe(1);
    expect(parade[2].counts[255 * 2]).toBe(0);
    expect(histogram[0][54]).toBe(1);
    expect(histogram[0][182]).toBe(1);
    expect(histogram[3][0]).toBe(2);
    expect(() => analyzeScopes(rgb, 3, 3)).toThrow(RangeError);
  });
});

it("keeps isolated scope bins when shrinking the plot raster", () => {
  const counts = new Uint32Array(16);
  counts[1] = 4;
  counts[5] = 8;
  counts[10] = 2;
  const smaller = fitDensity({ width: 4, height: 4, counts }, 2, 2);
  expect([...smaller.counts]).toEqual([12, 0, 0, 2]);
});
