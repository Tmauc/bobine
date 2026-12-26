import { rect } from "./drawing";
import { edit } from "./edit";
import type { Definition } from "./model";
import { effect, music, run, take, voice } from "./shots-kit";
import { decay } from "./timing";

/** Sounds pinned on a cut. */

export const impacts: Record<string, Definition> = {
  "sound-drop": edit(
    "Le dialogue s’arrête net et la batterie démarre exactement sur le changement de plan.",
    {
      length: 4.5,
      cuts: [take("lantern", 0), take("sunset", 2.1), take("towers", 3.3)],
      sounds: [voice(0, 1.9), music(2.1, 4.5)],
      notes: [{ from: 2.1, to: 4.5, text: "Drop sur la coupe" }],
      overlay: (f, [, , w, h]) => {
        const hit = decay(f.time, 2.1, 2.5);
        if (hit <= 0) return;
        f.c.globalAlpha = hit * 0.8;
        rect(f.c, "#ffffff", 0, 0, w, h);
      },
      poster: 0.55,
    },
  ),
  "sound-impact-black": edit(
    "Un bruit d’impact tombe pile sur une coupure au noir. Un court silence, puis la musique et l’image repartent.",
    {
      length: 4.6,
      cuts: [take("garden", 0), { start: 1.5 }, take("wing", 2.6)],
      sounds: [effect("impact", 1.5, 2.6), music(2.6, 4.6)],
      notes: [{ from: 1.5, to: 2.6, text: "Noir" }],
      poster: 0.3,
    },
  ),
  "sound-riser": edit(
    "Un souffle monte pendant que les plans défilent, puis se décharge d’un coup sur un impact grave.",
    {
      length: 4.4,
      cuts: [...run(["forest", "towers", "pagoda", "cliff"], 0, 0.7), take("wing", 2.8)],
      sounds: [
        effect("wind", 0, 2.8, [
          [0, 0.05],
          [1.6, 0.3],
          [2.8, 1],
        ]),
        effect("impact", 2.8, 4.4),
      ],
      notes: [
        { from: 0, to: 2.8, text: "Montée" },
        { from: 2.8, to: 4.4, text: "Impact" },
      ],
      poster: 0.6,
    },
  ),
  "sound-whoosh": edit(
    "Un souffle d’air est centré sur la coupe. Son point le plus fort tombe entre les deux plans.",
    {
      length: 3.4,
      cuts: [take("river", 0), take("towers", 1.7)],
      sounds: [
        {
          ...effect("whoosh", 1.1, 2.3, [
            [1.1, 0],
            [1.7, 1],
            [2.3, 0],
          ]),
          // The second gust of the recording peaks 1.25 s in: on the cut.
          from: 0.65,
        },
      ],
      notes: [{ from: 1.1, to: 2.3, text: "Whoosh centré" }],
      overlay: (f) => {
        const gap = (f.time - 1.7) / 0.22;
        const speed = Math.max(0, 1 - Math.abs(gap));
        if (speed > 0)
          f.fx({ motion: [0.4 * speed, 0], offset: [Math.sign(-gap) * 0.12 * speed, 0] });
      },
      poster: 0.5,
    },
  ),
};
