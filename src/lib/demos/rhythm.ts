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
      cuts: run(["river", "sunset", "towers", "garden", "dunes", "lantern", "cliff"]),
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
        ...run(["sunset", "towers", "fawn", "cliff", "pagoda", "garden"], 0, 0.25),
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
      length: 4,
      cuts: run(
        [
          ...([
            "river",
            "sunset",
            "towers",
            "pagoda",
            "lantern",
            "cliff",
            "dunes",
            "garden",
          ] as const),
          ...(["forest", "fawn", "cliffs", "wing", "sunset", "river", "towers"] as const),
          ...(["lantern", "garden", "cliff", "pagoda", "dunes"] as const),
        ],
        0,
        0.2,
      ),
      sounds: [music(0, 4)],
      poster: 0.5,
    },
  ),
  "rhythm-accelerate": edit(
    "Les plans raccourcissent peu à peu, de presque deux secondes à un quart de seconde. Sur la timeline, les clips deviennent de plus en plus étroits.",
    {
      length: 5.95,
      cuts: lengths([
        ["cliffs", 1.8],
        ["river", 1.2],
        ["pagoda", 0.9],
        ["lantern", 0.6],
        ["sunset", 0.45],
        ["cliff", 0.3],
        ["fawn", 0.25],
        ["garden", 0.25],
        ["towers", 0.2],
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
        ["towers", 0.2],
        ["garden", 0.25],
        ["fawn", 0.25],
        ["cliff", 0.3],
        ["sunset", 0.45],
        ["lantern", 0.65],
        ["river", 0.9],
        ["pagoda", 1.2],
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
        ...run(["pagoda", "lantern", "river"], 0, 1),
        ...run(["pagoda", "lantern", "river"], 3, 0.5),
        ...run(["pagoda", "lantern", "river"], 4.5, 0.3),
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
