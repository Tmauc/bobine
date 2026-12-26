import { describe, expect, it } from "vitest";
import { typeset } from "../../src/lib/content/typeset";
import { axisFor } from "../../src/lib/dom/stretch";
import { LOOK_PRESETS } from "../../src/lib/grade";
import { inside, toLook, toWheel } from "../../src/lib/lab/wheel";
import { arrangeWall } from "../../src/lib/effects/order";
import { composeLook } from "../../src/lib/look/state";
import { search, type SearchEntry } from "../../src/lib/search/match";

describe("stretched words", () => {
  const widths = [100, 150, 200, 260, 300];
  it("interpolates the width axis and stays inside the font", () => {
    expect(axisFor(widths, 40)).toBe(50);
    expect(axisFor(widths, 125)).toBeCloseTo(62.5);
    expect(axisFor(widths, 200)).toBeCloseTo(100);
    expect(axisFor(widths, 900)).toBe(150);
  });
});

describe("grading wheels", () => {
  it("round trips every tone and leaves luma alone", () => {
    for (const tone of ["lift", "gamma", "gain"] as const) {
      const wheel = { x: 0.4, y: -0.3, level: tone === "lift" ? 0.05 : 1.2 };
      const values = toLook(tone, wheel);
      const back = toWheel(tone, { ...LOOK_PRESETS.neutral, [tone]: values });
      expect(back.x).toBeCloseTo(wheel.x);
      expect(back.y).toBeCloseTo(wheel.y);
      expect(0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2]).toBeCloseTo(wheel.level);
    }
  });
  it("keeps the puck on the wheel", () => {
    const { x, y } = inside(3, 4);
    expect(Math.hypot(x, y)).toBeCloseTo(1);
  });
  it("leaves a technical grade untouched under a neutral look", () => {
    expect(composeLook(LOOK_PRESETS.warm, LOOK_PRESETS.neutral)).toEqual(LOOK_PRESETS.warm);
  });
});

describe("French spacing", () => {
  it("binds punctuation without touching tables, images or times", () => {
    expect(typeset("Balance : « trois » !")).toBe("Balance\u00a0: «\u00a0trois\u00a0»\u00a0!");
    expect(typeset("| :--- | ---: |")).toBe("| :--- | ---: |");
    expect(typeset("voir ![a](diagram:b) à 32:40")).toBe("voir ![a](diagram:b) à 32:40");
  });
});

describe("site search", () => {
  const entry = (title: string, text: string): SearchEntry => ({
    section: "effets",
    kind: "Effet",
    title,
    text,
    href: "/",
  });
  const entries = [entry("Fondu au noir", "Fade"), entry("Étalonnage froid", "Un fondu bleu")];
  it("ignores accents, ranks titles first and falls back to partial answers", () => {
    expect(search(entries, "etalonnage")).toEqual([entries[1]]);
    expect(search(entries, "fondu")).toEqual(entries);
    expect(search(entries, "fondu rouge")).toEqual(entries);
    expect(search(entries, "rouge")).toEqual([]);
    expect(search(entries, "  ")).toEqual([]);
  });
});

describe("effect wall", () => {
  it("puts useful effects first and lets types take turns", () => {
    const effect = (name: string, type: string, mustHave: number) => ({
      slug: name,
      name,
      type,
      mustHave,
    });
    const wall = arrangeWall(
      [
        effect("a", "son", 3),
        effect("b", "son", 3),
        effect("c", "son", 3),
        effect("d", "texte", 3),
        effect("e", "texte", 1),
      ],
      (slug) => slug === "c",
      ({ name }) => name,
    );
    expect(wall.map(({ name }) => name)).toEqual(["c", "d", "a", "b", "e"]);
  });

  it("keeps the same scene away from itself while another one is left", () => {
    const wall = arrangeWall(
      ["maison 1", "maison 2", "pont", "ville"].map((name) => ({
        slug: name,
        name,
        type: "cadre",
        mustHave: 3,
      })),
      () => false,
      ({ name }) => name.split(" ")[0] ?? "",
    );
    expect(wall.map(({ name }) => name)).toEqual(["maison 1", "pont", "ville", "maison 2"]);
  });
});
