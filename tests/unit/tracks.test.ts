import { describe, expect, it } from "vitest";
import { byReadingOrder, trackRank, type Placed } from "../../src/lib/content/tracks";

const chapter = (guide: Placed["guide"], track: string, order: number) => ({ guide, track, order });

describe("reading order", () => {
  it("follows the tracks, not the chapter order", () => {
    const list = [
      chapter("editing", "Progresser", 16),
      chapter("editing", "Façonner", 11),
      chapter("editing", "Resolve pas à pas", 22),
      chapter("editing", "Resolve pas à pas", 21),
      chapter("editing", "Tourner", 1),
    ];
    expect(list.sort(byReadingOrder).map(({ order }) => order)).toEqual([1, 21, 22, 11, 16]);
  });

  it("refuses an unknown track", () => {
    expect(() => trackRank(chapter("grading", "Ailleurs", 1))).toThrow("Unknown track");
  });
});
