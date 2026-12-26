import { expect, it } from "vitest";
import { triedLine } from "../../src/lib/effects/tried";

const tried = { recipeStatus: "verified" };
const untried = { recipeStatus: "tutorial" };

it("never claims more than the recipes really tried", () => {
  expect(triedLine([untried, untried])).toContain("Aucune recette");
  expect(triedLine([tried, untried])).toContain("1 sur 2");
  expect(triedLine([tried, tried])).toContain("Toutes les recettes");
});
