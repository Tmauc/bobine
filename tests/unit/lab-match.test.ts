import { describe, expect, it } from "vitest";
import { createGradeTransform, LOOK_LIMITS, type RGB } from "../../src/lib/grade";
import {
  average,
  describeGap,
  describeMatch,
  FAULTS,
  gap,
  solve,
} from "../../src/lib/lab/match/model";

const grey: RGB = [0.6, 0.63, 0.6];
const skin: RGB = [0.7, 0.59, 0.52];

describe("shot matching", () => {
  it("offers a setting that undoes each fault, inside the controls", () => {
    for (const { look } of FAULTS) {
      const answer = solve(look);
      for (const colour of [grey, skin]) {
        const back = createGradeTransform(answer)(createGradeTransform(look)(colour));
        back.forEach((value, index) => {
          expect(value).toBeCloseTo(colour[index] ?? 0, 4);
        });
      }
      for (const level of [answer.gain[0], answer.gamma[0]]) {
        expect(level).toBeGreaterThanOrEqual(0.4);
        expect(level).toBeLessThanOrEqual(1.6);
      }
      expect(Math.abs(answer.temperature)).toBeLessThan(LOOK_LIMITS.temperature[1]);
    }
  });
  it("says when the original difference is back, rounding of the picture included", () => {
    const wanted: RGB = [0.55, 0.57, 0.56];
    const byte = (colour: RGB): RGB => [
      Math.round(colour[0] * 255) / 255,
      Math.round(colour[1] * 255) / 255,
      Math.round(colour[2] * 255) / 255,
    ];
    for (const { look } of FAULTS) {
      const spoiled = byte(createGradeTransform(look)(grey));
      const solved = createGradeTransform(solve(look))(spoiled);
      expect(describeMatch(wanted, solved, grey)).toBe("Écart d’origine retrouvé");
      expect(describeMatch(wanted, spoiled, grey)).not.toBe("Écart d’origine retrouvé");
    }
  });
  it("names each fault from what is measured", () => {
    const reading = FAULTS.map(({ look }) => describeGap(gap(grey, average([grey], look))));
    expect(reading[0]).toMatch(/trop sombre, .* vers le bleu/);
    expect(reading[1]).toMatch(/vers le vert/);
    expect(reading[2]).toMatch(/trop clair, .* vers le (jaune|rouge)/);
    expect(describeGap(gap(skin, skin))).toBe("Même niveau, même couleur");
  });
  it("measures the brighter half of an area", () => {
    const [r] = average([
      [0.1, 0.1, 0.1],
      [0.5, 0.5, 0.5],
    ]);
    expect(r).toBeCloseTo(0.5);
  });
});
