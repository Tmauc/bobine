import { describe, expect, it } from "vitest";
import {
  BEATS,
  BPM,
  clampBpm,
  describeRhythm,
  drumsFor,
  lengths,
  PRESETS,
  readCuts,
  seconds,
  shotAt,
  tempoFrom,
  toggleCut,
} from "../../src/lib/lab/rhythm/model";
import {
  CUT,
  describeCut,
  heardAt,
  LENGTH,
  piecesFor,
  REACH,
  readOffset,
} from "../../src/lib/lab/sound/model";

describe("sound against picture", () => {
  it("moves only the sound and keeps the drums in sync with their picture", () => {
    for (const offset of [-REACH, -18, 0, 18, REACH]) {
      const [forest, drums] = piecesFor(offset);
      expect(forest?.length).toBeCloseTo(CUT + offset / 24);
      expect((drums?.at ?? 0) + (drums?.length ?? 0)).toBeCloseTo(LENGTH);
      expect(heardAt(offset, 5)).toEqual({ sound: "drums", time: expect.closeTo(3.8) as number });
      expect(drums?.from).toBeGreaterThanOrEqual(0);
      // The drum file lasts 5.65 s.
      expect((drums?.from ?? 0) + (drums?.length ?? 0)).toBeLessThan(5.65);
    }
  });
  it("names the cut from what is heard first", () => {
    expect(describeCut(-18)).toMatch(/^Coupe en J .*18 images, soit 0,75 s/);
    expect(describeCut(0)).toMatch(/^Coupe franche/);
    expect(describeCut(1)).toMatch(/^Coupe en L .*1 image, soit 0,04 s/);
    expect([readOffset("99"), readOffset("-5"), readOffset("x"), readOffset(null)]).toEqual([
      REACH,
      -5,
      -18,
      -18,
    ]);
  });
});

describe("cuts on the beat", () => {
  it("never changes the picture more than three times in any second", () => {
    for (const bpm of [clampBpm(9999), BPM.max, BPM.start]) {
      const changes = PRESETS.every.slice(1).map((beat) => seconds(beat, bpm));
      for (const start of changes)
        expect(changes.filter((at) => at >= start && at <= start + 1).length).toBeLessThanOrEqual(
          3,
        );
    }
  });
  it("reads a tempo from taps and forgets it after a pause", () => {
    expect(tempoFrom([0, 500, 1000])).toBeUndefined();
    expect(tempoFrom([0, 500, 1010, 1500])).toBe(120);
    expect(tempoFrom([0, 100, 200, 5000, 5600, 6200, 6800])).toBe(100);
  });
  it("toggles cuts, keeps the first shot and measures the lengths", () => {
    expect(toggleCut([0, 4], 0)).toEqual([0, 4]);
    expect(toggleCut([0, 4], 2)).toEqual([0, 2, 4]);
    expect(toggleCut([0, 2, 4], 2)).toEqual([0, 4]);
    expect(lengths(PRESETS.breathe)).toEqual([4, 2, 2, 1, 1, 1, 1, 4]);
    expect(shotAt(PRESETS.breathe, 7)).toBe(2);
    expect(drumsFor(120)).toHaveLength(BEATS);
  });
  it("describes and restores a shared rhythm", () => {
    expect(describeRhythm(PRESETS.bar, 120)).toMatch(/^4 plans de 2,00 s\. Tous durent pareil/);
    expect(describeRhythm(PRESETS.breathe, 100)).toMatch(/^8 plans, de 0,60 s à 2,40 s/);
    expect(readCuts("3.1.40")).toEqual([0, 1, 3]);
    expect(readCuts("<b>")).toBe(PRESETS.breathe);
  });
});
