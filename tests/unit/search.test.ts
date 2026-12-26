import { describe, expect, it } from "vitest";
import { buildSearchIndex } from "../../src/lib/search";
import { search } from "../../src/lib/search/match";
import { quality, queryWords } from "../../src/lib/search/words";
import questions from "./search-questions.json" with { type: "json" };

const index = await buildSearchIndex();
const top = (query: string) => search(index, query).slice(0, 3);

describe("beginner questions", () => {
  it.each(questions as [string, string[]][])("answers %s in the first three", (query, accepted) => {
    const found = top(query).map(({ href }) => href);
    expect(
      found.some((href) => accepted.includes(href)),
      found.join(" "),
    ).toBe(true);
  });

  it.each([
    ["comment exporter pour YouTube ?", false],
    ["comment faire un ralenti ?", false],
    ["comment enlever le bruit de fond ?", false],
    ["ma vidéo saccade", true],
    ["je n'entends rien", true],
    ["mes clips sont rouges", true],
  ])("opens %s on the troubleshooting only for a complaint", (query, complaint) => {
    expect(top(query)[0]?.section === "depannage").toBe(complaint);
  });

  it("only expects pages that exist", () => {
    const known = new Set(index.map(({ href }) => href));
    for (const [, accepted] of questions as [string, string[]][])
      for (const href of accepted) expect(known.has(href), href).toBe(true);
  });

  it("forgives a typo and drops empty words", () => {
    expect(queryWords("comment faire un fondu")).toEqual(["fondu"]);
    expect(quality("stabliser", "stabiliser")).toBeGreaterThan(0);
    expect(quality("log", "son")).toBe(0);
  });
});
