import { edit } from "./edit";
import type { Definition } from "./model";
import { effect, music, run, take } from "./shots-kit";
import { ease } from "./timing";

/** Sequences built around a break or an ending. */

export const endings: Record<string, Definition> = {
  "structure-format": edit(
    "Des plans calmes en plein cadre sont coupés par de brèves rafales recadrées en 4:3.",
    {
      length: 6,
      cuts: [
        take("cliffs", 0),
        ...run(["rope", "robot", "portrait"], 1.8, 0.4),
        take("forest", 3),
        ...run(["junkyard", "city", "trio"], 4.8, 0.4),
      ],
      sounds: [music(0, 6)],
      overlay: (f, [, , w, h], cut) => {
        if (cut === 0 || cut === 4) return;
        f.c.fillStyle = "#0d0d0d";
        const side = (w - (h * 4) / 3) / 2;
        f.c.fillRect(0, 0, side, h);
        f.c.fillRect(w - side, 0, side, h);
      },
      poster: 0.34,
    },
  ),
  "structure-fall": edit(
    "Juste après le temps fort, la dernière seconde coupe sur un plan calme et inattendu.",
    {
      length: 5.4,
      cuts: [
        ...run(["rope", "rocket", "robot", "junkyard"], 0, 0.9),
        take("portrait", 3.6, { zoom: 1.3 }),
      ],
      sounds: [music(0, 3.6)],
      notes: [{ from: 3.6, to: 5.4, text: "Chute, sans musique" }],
      poster: 0.75,
    },
  ),
  "structure-hold-breath": edit(
    "Juste avant le refrain, le montage s’arrête sur un plan sombre puis un écran noir très court. Ensuite, tout accélère.",
    {
      length: 6,
      cuts: [
        ...run(["bridge", "robot"], 0, 0.9),
        take("celia", 1.8, { push: 0 }),
        { start: 3.3 },
        ...run(
          ["rope", "city", "junkyard", "rocket", "dunes", "trio", "cliffs", "house"],
          3.6,
          0.3,
        ),
      ],
      sounds: [music(0, 1.8), music(3.6, 6)],
      overlay: (f, area, cut) => {
        if (cut === 2) f.fx({ exposure: 0.6, saturation: 0.5 }, area);
      },
      notes: [
        { from: 1.8, to: 3.6, text: "On retient" },
        { from: 3.6, to: 6, text: "Refrain" },
      ],
      poster: 0.45,
    },
  ),
  "structure-dark-end": edit(
    "Un dernier plan sombre glisse doucement vers le noir pendant que le son s’efface.",
    {
      length: 5,
      cuts: [take("house", 0), take("forest", 1.4)],
      sounds: [
        effect("wind", 0, 5, [
          [0, 0.8],
          [2.4, 0.8],
          [5, 0],
        ]),
      ],
      overlay: (f, [, , w, h], cut) => {
        if (cut === 0) return;
        f.c.globalAlpha = 0.35 + 0.65 * ease(f.time, 2.4, 4.8);
        f.c.fillStyle = "#0d0d0d";
        f.c.fillRect(0, 0, w, h);
      },
      poster: 0.5,
    },
  ),
};
