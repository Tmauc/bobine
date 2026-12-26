import { edit } from "./edit";
import type { Definition } from "./model";
import { ambience, music, run, take } from "./shots-kit";

/** Openings that take their time. */

export const slow: Record<string, Definition> = {
  "opening-hold": edit(
    "Un seul plan large et stable tient plus de quatre secondes avant la première coupe. Le regard a le temps d’entrer dans la scène.",
    {
      length: 6.4,
      cuts: [take("cliffs", 0, { push: 0.008 }), take("river", 4.8), take("cliff", 5.6)],
      sounds: [ambience(0, 6.4)],
      notes: [{ from: 0, to: 4.8, text: "4,8 secondes sans coupe" }],
      poster: 0.4,
    },
  ),
  "opening-two-long": edit(
    "Deux plans larges et calmes durent chacun longtemps, puis une coupe sèche lance les images rapides.",
    {
      length: 8.4,
      cuts: [
        take("forest", 0),
        take("dunes", 3),
        ...run(["sunset", "towers", "garden", "lantern"], 6),
      ],
      sounds: [music(6, 8.4), ambience(0, 6)],
      notes: [
        { from: 0, to: 6, text: "Deux plans longs" },
        { from: 6, to: 8.4, text: "Ça part" },
      ],
      poster: 0.3,
    },
  ),
  "opening-long-then-cut": edit(
    "Un plan d’ouverture tenu quatre secondes et demie précède une suite de plans courts posés sur le tempo.",
    {
      length: 8.1,
      cuts: [
        take("pagoda", 0, { push: 0.03 }),
        ...run(["lantern", "river", "sunset", "towers", "cliff", "garden"], 4.5),
      ],
      sounds: [
        music(4.5, 8.1),
        ambience(0, 4.8, [
          [0, 0.7],
          [4.3, 0.7],
          [4.8, 0],
        ]),
      ],
      notes: [{ from: 0, to: 4.5, text: "4,5 secondes" }],
      poster: 0.3,
    },
  ),
};
