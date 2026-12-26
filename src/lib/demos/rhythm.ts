import { edit } from "./edit";
import type { Definition } from "./model";
import { breaks } from "./rhythm-breaks";
import { lengths, music, run, take } from "./shots-kit";

/** Cutting patterns, read on the timeline as clip lengths. */

export const demos: Record<string, Definition> = {
  "rhythm-beat": edit(
    "Chaque coupe tombe exactement sur une frappe de percussion. Les bords des plans et les pics du son sont alignés.",
    {
      length: 4.2,
      cuts: run(["bridge", "rope", "city", "junkyard", "dunes", "trio", "robot"]),
      sounds: [music(0, 4.2)],
      notes: [{ from: 0, to: 4.2, text: "Une coupe par temps" }],
      poster: 0.62,
    },
  ),
  "rhythm-burst": edit(
    "Six plans très courts défilent en coupes sèches dès la première image, puis un plan posé prend le relais.",
    {
      length: 4,
      cuts: [
        ...run(["rope", "city", "portrait", "robot", "house", "junkyard"], 0, 0.25),
        take("dunes", 1.5),
      ],
      sounds: [music(0, 4)],
      notes: [
        { from: 0, to: 1.5, text: "Rafale" },
        { from: 1.5, to: 4, text: "Plan posé" },
      ],
      poster: 0.22,
    },
  ),
  "rhythm-volley": edit(
    "Vingt plans de quelques images chacun défilent en rafale, sans aucune transition.",
    {
      length: 3.3,
      cuts: run(
        [
          ...(["bridge", "rope", "city", "house", "trio", "robot", "dunes", "junkyard"] as const),
          ...(["forest", "portrait", "cliffs", "rocket", "rope", "bridge", "city"] as const),
          ...(["trio", "junkyard", "robot", "house", "dunes"] as const),
        ],
        0,
        1 / 6,
      ),
      sounds: [music(0, 3.3)],
      poster: 0.5,
    },
  ),
  "rhythm-accelerate": edit(
    "Les plans raccourcissent peu à peu, de presque deux secondes à un quart de seconde. Sur la timeline, les clips deviennent de plus en plus étroits.",
    {
      length: 5.95,
      cuts: lengths([
        ["cliffs", 1.8],
        ["bridge", 1.2],
        ["house", 0.9],
        ["trio", 0.6],
        ["rope", 0.45],
        ["robot", 0.3],
        ["portrait", 0.25],
        ["junkyard", 0.25],
        ["city", 0.2],
      ]),
      sounds: [music(0, 5.95)],
      poster: 0.72,
    },
  ),
  "rhythm-decelerate": edit(
    "Des plans très courts au départ s’allongent peu à peu jusqu’à une cadence calme.",
    {
      length: 5.7,
      cuts: lengths([
        ["city", 0.2],
        ["junkyard", 0.25],
        ["portrait", 0.25],
        ["robot", 0.3],
        ["rope", 0.45],
        ["trio", 0.65],
        ["bridge", 0.9],
        ["house", 1.2],
        ["cliffs", 1.5],
      ]),
      sounds: [music(0, 5.7)],
      poster: 0.45,
    },
  ),
  "rhythm-loop-faster": edit(
    "La même suite de trois plans revient trois fois, avec des plans de plus en plus courts à chaque tour.",
    {
      length: 5.4,
      cuts: [
        ...run(["house", "trio", "bridge"], 0, 1),
        ...run(["house", "trio", "bridge"], 3, 0.5),
        ...run(["house", "trio", "bridge"], 4.5, 0.3),
      ],
      sounds: [music(0, 5.4)],
      notes: [
        { from: 0, to: 3, text: "Premier tour" },
        { from: 3, to: 4.5, text: "Deuxième" },
        { from: 4.5, to: 5.4, text: "Troisième" },
      ],
      poster: 0.68,
    },
  ),
  ...breaks,
};
