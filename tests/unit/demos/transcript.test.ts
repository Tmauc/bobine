import { expect, it } from "vitest";
import { transcript } from "../../../src/lib/demos/transcript";

it("tells what is heard and when", () => {
  const drums = { track: "Musique", wave: "drums" } as const;
  const hit = { track: "Effets", wave: "impact", filter: "muffled" } as const;
  expect(
    transcript([
      { ...drums, start: 3.6, end: 5.4 },
      { ...hit, start: 1.5, end: 2 },
      { ...drums, start: 0, end: 1.2 },
      { ...hit, start: 2.4, end: 3 },
    ]),
  ).toBe("percussions de 0 à 1,2 s et de 3,6 à 5,4 s, impact étouffé à 1,5 s et à 2,4 s");
});
