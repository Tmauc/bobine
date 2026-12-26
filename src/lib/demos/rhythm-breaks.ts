import { edit } from "./edit";
import type { Definition } from "./model";
import { music, run, take } from "./shots-kit";

/** Patterns where a long shot answers short ones. */

export const breaks: Record<string, Definition> = {
  "rhythm-alternate": edit(
    "Des blocs de coupes très courtes alternent avec un plan calme tenu plus de deux fois plus longtemps que tout le bloc.",
    {
      length: 6,
      cuts: [
        ...run(["rope", "city", "portrait", "robot"], 0, 0.3),
        take("cliffs", 1.2),
        ...run(["junkyard", "trio", "house", "bridge"], 3, 0.3),
        take("dunes", 4.2),
      ],
      sounds: [music(0, 6)],
      notes: [
        { from: 0, to: 1.2, text: "Rafale" },
        { from: 1.2, to: 3, text: "On respire" },
        { from: 3, to: 4.2, text: "Rafale" },
        { from: 4.2, to: 6, text: "On respire" },
      ],
    },
  ),
  "rhythm-break": edit(
    "Une première moitié très rythmée laisse brusquement place à un seul plan long et calme.",
    {
      length: 6,
      cuts: [
        ...run(["rope", "city", "robot", "portrait", "junkyard", "trio", "house"], 0, 0.3),
        take("forest", 2.1),
      ],
      sounds: [
        music(0, 6, [
          [0, 1],
          [2.1, 1],
          [2.4, 0.25],
          [6, 0.15],
        ]),
      ],
      notes: [{ from: 2.1, to: 6, text: "Rupture" }],
      poster: 0.6,
    },
  ),
  "rhythm-last-shot": edit(
    "Après une cadence régulière, le dernier plan dure trois fois plus longtemps que les autres.",
    {
      length: 6,
      cuts: [
        ...run(["bridge", "rope", "robot", "trio", "junkyard"], 0, 0.75),
        take("cliffs", 3.75),
      ],
      sounds: [music(0, 6)],
      notes: [{ from: 3.75, to: 6, text: "Dernier plan, 3 fois plus long" }],
      poster: 0.8,
    },
  ),
  "rhythm-still": edit(
    "Des plans fixes se suivent par simples coupes franches. Chacun dure plusieurs secondes et laisse le temps de regarder.",
    {
      length: 12,
      cuts: [
        take("forest", 0, { push: 0 }),
        take("cliffs", 4, { push: 0 }),
        take("dunes", 8, { push: 0 }),
      ],
      notes: [
        { from: 0, to: 4, text: "4 secondes" },
        { from: 4, to: 8, text: "4 secondes" },
        { from: 8, to: 12, text: "4 secondes" },
      ],
      poster: 0.5,
    },
  ),
  "rhythm-groups": edit(
    "Les plans courts sont regroupés par lieu, trois par trois. Chaque groupe forme un petit chapitre.",
    {
      length: 5.4,
      cuts: [
        take("bridge", 0),
        take("robot", 0.6),
        take("bridge", 1.2, { zoom: 2.4, look: [0.53, 0.25] }),
        take("house", 1.8),
        take("trio", 2.4),
        take("house", 3, { zoom: 2.8, look: [0.41, 0.45] }),
        take("cliffs", 3.6),
        take("dunes", 4.2),
        take("forest", 4.8),
      ],
      sounds: [music(0, 5.4)],
      notes: [
        { from: 0, to: 1.8, text: "Le pont" },
        { from: 1.8, to: 3.6, text: "La maison" },
        { from: 3.6, to: 5.4, text: "Dehors" },
      ],
      poster: 0.4,
    },
  ),
};
