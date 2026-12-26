import { rect } from "./drawing";
import { edit } from "./edit";
import type { Definition } from "./model";
import { ambience, effect, music, run, take, voice } from "./shots-kit";
import { decay } from "./timing";

/** Openings that promise something before the music takes over. */

export const hooks: Record<string, Definition> = {
  "opening-raw-hook": edit(
    "Un plan brut avec ses sons réels, puis une coupe franche sur le premier temps fort de la musique.",
    {
      length: 5.1,
      cuts: [
        take("close", 0, { push: 0 }),
        ...run(["rope", "city", "rocket", "junkyard", "robot"], 2.1),
      ],
      sounds: [voice(0.3, 1.8), music(2.1, 5.1), ambience(0, 2.1, [[0, 0.7]])],
      notes: [
        { from: 0, to: 2.1, text: "Brut" },
        { from: 2.1, to: 5.1, text: "Premier temps fort" },
      ],
      poster: 0.5,
    },
  ),
  "opening-radio": edit(
    "Une voix étroite, façon radio, accompagne les premiers plans. Après un bruit de réglage, la musique nette prend le relais.",
    {
      length: 5.4,
      cuts: [
        take("city", 0),
        take("rocket", 1.5),
        ...run(["rope", "junkyard", "robot", "dunes"], 3),
      ],
      sounds: [
        { ...voice(0.3, 2.7, [[0.3, 0.38]]), filter: "radio" },
        music(3, 5.4),
        effect("whoosh", 0, 0.5, [[0, 0.35]]),
        effect("whoosh", 2.6, 3, [[2.6, 0.4]]),
      ],
      notes: [
        { from: 0, to: 3, text: "Voix filtrée" },
        { from: 3, to: 5.4, text: "Son plein" },
      ],
      poster: 0.3,
    },
  ),
  "opening-spoken-hook": edit(
    "Après une phrase d’accroche, la voix s’arrête net. La musique porte alors seule un montage d’images.",
    {
      length: 5.7,
      cuts: [
        take("thom", 0, { look: [0.32, 0.45], push: 0 }),
        ...run(["bridge", "city", "house", "rope", "cliffs", "dunes"], 2.1),
      ],
      sounds: [voice(0.1, 2.1), music(2.1, 5.7)],
      notes: [
        { from: 0, to: 2.1, text: "La phrase" },
        { from: 2.1, to: 5.7, text: "Les images" },
      ],
      poster: 0.2,
    },
  ),
  "opening-dialogue": edit(
    "Un plan large puis un gros plan posent une réplique et une réaction. La musique n’arrive qu’après.",
    {
      length: 5.6,
      cuts: [
        take("wide", 0, { at: 0.6, look: [0.5, 0.35], push: 0 }),
        take("celia", 1.8, { push: 0 }),
        take("city", 3.6),
      ],
      sounds: [voice(0.2, 1.7), music(3.6, 5.6)],
      notes: [
        { from: 0, to: 1.8, text: "Réplique" },
        { from: 1.8, to: 3.6, text: "Réaction" },
      ],
      poster: 0.45,
    },
  ),
  "opening-backstage": edit(
    "Quelques plans bruts, ternes et bancals montrent les coulisses. Une coupe sèche révèle l’image finale.",
    {
      length: 4.8,
      cuts: [
        ...run(["houseLog", "houseLog", "houseLog"], 0, 0.9).map((cut, i) => ({
          ...cut,
          look: (
            [
              [0.75, 0.4],
              [0.2, 0.6],
              [0.41, 0.5],
            ] as const
          )[i],
          zoom: [2, 2.4, 1.3][i],
        })),
        take("house", 2.7),
      ],
      sounds: [ambience(0, 2.7), music(2.7, 4.8)],
      notes: [
        { from: 0, to: 2.7, text: "Coulisses" },
        { from: 2.7, to: 4.8, text: "Résultat" },
      ],
      poster: 0.7,
    },
  ),
  "opening-drop": edit(
    "Après un noir très court et un choc, le montage démarre d’un coup sur le temps fort.",
    {
      length: 4.4,
      cuts: [
        take("landing", 0, { push: 0 }),
        { start: 1.1 },
        ...run(["rope", "rocket", "city", "junkyard", "dunes"], 1.4),
      ],
      sounds: [effect("impact", 1.1, 1.4), music(1.4, 4.4)],
      overlay: (f, [, , w, h]) => {
        f.c.globalAlpha = 0.7 * decay(f.time, 1.4, 1.7);
        rect(f.c, "#ffffff", 0, 0, w, h);
      },
      poster: 0.4,
    },
  ),
};
