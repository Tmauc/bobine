import { describe, expect, it } from "vitest";
import { exportCube, INPUT_PROFILES, LOOK_PRESETS, type Look } from "../../../src/lib/grade";

const SIZE = 33;
function read(look: Look) {
  const text = exportCube(look, { input: INPUT_PROFILES.rec709, output: "rec709-gamma24" });
  const rows = text
    .split("\n")
    .filter((line) => /^\d/.test(line))
    .map((line) => line.split(" ").map(Number));
  expect(rows).toHaveLength(SIZE ** 3);
  return (r: number, g: number, b: number) => rows[r + g * SIZE + b * SIZE * SIZE] ?? [];
}

describe("Rec.709 gamma 2.4 LUT", () => {
  it("changes nothing with a neutral look", () => {
    const at = read(LOOK_PRESETS.neutral);
    for (const [r, g, b] of [
      [0, 0, 0],
      [1, 7, 30],
      [16, 16, 16],
      [32, 0, 9],
      [32, 32, 32],
    ] as const)
      [r, g, b].forEach((step, channel) => {
        expect(at(r, g, b)[channel]).toBeCloseTo(step / 32, 6);
      });
  });

  it("applies a gain in linear light, decoded and encoded at 2.4", () => {
    const at = read({ ...LOOK_PRESETS.neutral, gain: [0.5, 1, 1] });
    // By hand: ((16/32)^2.4 * 0.5)^(1/2.4) = 0.5 * 0.5^(1/2.4) = 0.3745767
    expect(at(16, 16, 16)[0]).toBeCloseTo(0.3745767, 6);
    expect(at(16, 16, 16)[1]).toBeCloseTo(0.5, 6);
  });
});
