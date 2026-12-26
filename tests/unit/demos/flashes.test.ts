import { describe, expect, it } from "vitest";
import { createFlashCounter, maxChanges } from "../../support/flashes";

const white = [1, 1, 1];
const black = [0, 0, 0];

/** Alternates two colors over a part of a 20 by 10 grid whose field is the whole grid. */
function changes(from: number[], to: number[], perSecond: number, share = 1) {
  const counter = createFlashCounter({ columns: 20, rows: 10, rate: 60, field: [20, 10] });
  for (let i = 0; i < 180; i++) {
    const color = Math.floor((i * perSecond) / 60) % 2 ? to : from;
    counter.add(
      new Float32Array(
        Array.from({ length: 200 }, (_, cell) => (cell < 200 * share ? color : from)).flat(),
      ),
    );
  }
  return counter.result.changes;
}

describe("flash counter", () => {
  it("accepts three flashes per second and refuses four", () => {
    expect(changes(black, white, 5)).toBeLessThanOrEqual(maxChanges);
    expect(changes(black, white, 8)).toBeGreaterThan(maxChanges);
  });

  it("ignores small areas, small changes and changes between bright pictures", () => {
    expect(changes(black, white, 20, 0.24)).toBe(0);
    expect(changes(black, white, 20, 0.25)).toBeGreaterThan(maxChanges);
    expect(changes(black, [0.09, 0.09, 0.09], 20)).toBe(0);
    expect(changes([0.85, 0.85, 0.85], white, 20)).toBe(0);
  });

  it("counts saturated red flashes too weak in luminance", () => {
    expect(changes(black, [0.3, 0, 0], 20)).toBeGreaterThan(maxChanges);
    expect(changes(black, [0.1, 0.1, 0.1], 20)).toBeGreaterThan(maxChanges);
    expect(changes(black, [0, 0, 0.3], 20)).toBe(0);
  });

  it("ignores neighbours that never change together, like a detailed picture that moves", () => {
    const counter = createFlashCounter({ columns: 20, rows: 10, rate: 60, field: [20, 10] });
    for (let i = 0; i < 180; i++)
      counter.add(new Float32Array(600).map((_, j) => ((i + Math.floor(j / 3)) % 20 < 3 ? 1 : 0)));
    expect(counter.result.changes).toBeLessThan(2);
  });

  it("follows gradual changes", () => {
    const counter = createFlashCounter({ columns: 1, rows: 1, rate: 60, field: [1, 1] });
    for (let i = 0; i < 120; i++) {
      const level = 0.5 + 0.4 * Math.sin((i / 60) * 2 * Math.PI * 5);
      counter.add(new Float32Array([level, level, level]));
    }
    expect(counter.result.changes).toBeGreaterThan(maxChanges);
  });
});
