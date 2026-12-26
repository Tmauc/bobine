import { describe, expect, it } from "vitest";
import { goals } from "../../src/data/goals";
import { getCollection } from "../support/astro-content";

const workshops = (await getCollection("workshops")).map(({ data }) => data);
const chapters = new Set(
  (await getCollection("chapters")).map(({ data }) => `${data.guide}/${String(data.order)}`),
);

describe("workshops", () => {
  it("offers eight workshops in one teaching order", () => {
    expect(workshops.map(({ order }) => order).sort((a, b) => a - b)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
  });

  it("points only to chapters and routes that exist", () => {
    const routes = new Set(goals.map(({ slug }) => slug));
    for (const workshop of workshops) {
      for (const route of workshop.routes) expect(routes).toContain(route);
      for (const { chapter } of workshop.steps) if (chapter) expect(chapters).toContain(chapter);
    }
  });

  it("gives every workshop something to edit", () => {
    for (const { slug, downloads, shooting } of workshops)
      expect(downloads.length > 0 || Boolean(shooting), slug).toBe(true);
  });

  it("keeps dashes and semicolons out of the text", () => {
    expect(JSON.stringify(workshops)).not.toMatch(/[—–;]/);
  });
});
