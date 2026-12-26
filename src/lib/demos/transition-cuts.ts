import { cyan, layer } from "./drawing";
import { edit } from "./edit";
import type { Definition, Frame } from "./model";
import { ease } from "./timing";

function target(f: Frame, x: number, y: number, w: number, h: number) {
  layer(f.c, () => {
    f.c.globalAlpha = ease(f.t, 0.04, 0.14) - ease(f.t, 0.86, 0.96);
    f.c.beginPath();
    f.c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    f.c.strokeStyle = cyan;
    f.c.lineWidth = 5;
    f.c.stroke();
  });
}

const landed = { land: [0.5, 0.5], push: 0 } as const;

/** Hard cuts: nothing hides them, the pictures on both sides do the work. */
export const cuts: Record<string, Definition> = {
  "transition-action": edit(
    "Le faon commence à baisser la tête en plan large. La coupe tombe pendant le geste et la tête finit de descendre en plan serré. Le geste continue d’un plan à l’autre.",
    {
      length: 3.6,
      cuts: [
        { shot: "fawnLive", start: 0, at: 1.2, push: 0 },
        { shot: "fawnLive", start: 1.7, at: 2.9, zoom: 2, look: [0.62, 0.6], push: 0 },
      ],
      notes: [{ from: 1.2, to: 2.2, text: "Le geste traverse la coupe" }],
      poster: 0.5,
    },
  ),
  "transition-shape": edit(
    "La tête du faon, la fenêtre de la lanterne et le soleil se suivent en coupe franche. Le cercle ne bouge pas : chaque forme garde la même place et la même taille.",
    {
      length: 3.6,
      cuts: [
        { shot: "fawn", start: 0, look: [0.547, 0.29], zoom: 1.9, ...landed },
        { shot: "lantern", start: 1.2, look: [0.655, 0.36], zoom: 1.6, ...landed },
        { shot: "sunset", start: 2.4, look: [0.69, 0.33], zoom: 1.7, ...landed },
      ],
      overlay: (f, [, , w, h]) => {
        target(f, w / 2, h / 2, 128, 178);
      },
      poster: 0.45,
    },
  ),
  "transition-axial": edit(
    "Du plan large au plan serré en une coupe franche, sans changer d’axe. Le sujet reste au même endroit et grandit d’un coup.",
    {
      length: 3.2,
      cuts: [
        { shot: "pagoda", start: 0, look: [0.55, 0.45] },
        { shot: "pagoda", start: 1.6, look: [0.55, 0.36], zoom: 2.9 },
      ],
      notes: [{ from: 1.6, to: 3.2, text: "Même axe, cadre serré" }],
      poster: 0.55,
    },
  ),
  "transition-jump": edit(
    "Le bassin reste fixe. À chaque coupe franche, les carpes changent de place d’un coup.",
    {
      length: 4,
      cuts: [0, 1.5, 2.5, 4].map((at, i) => ({ shot: "koi", start: i, at, push: 0 })),
      notes: [{ from: 0, to: 4, text: "Même cadre, le temps saute" }],
    },
  ),
};
