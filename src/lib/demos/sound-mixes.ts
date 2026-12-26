import { edit } from "./edit";
import type { Definition } from "./model";
import { ambience, effect, music, run, take, voice } from "./shots-kit";

/** Several sounds living together, or arriving in a given order. */

export const mixes: Record<string, Definition> = {
  "sound-mix": edit(
    "La musique porte la séquence. Les sons réels restent dessous, plus bas, mais on les entend toujours.",
    {
      length: 5.4,
      cuts: run(["forest", "river", "cliffs"], 0, 1.8),
      sounds: [music(0, 5.4, [[0, 0.8]]), ambience(0, 5.4, [[0, 0.35]])],
    },
  ),
  "sound-layers": edit(
    "Quatre pistes se superposent : une ambiance continue, des bruitages, un souffle puis un impact, et la musique qui entre à la fin.",
    {
      length: 5.4,
      cuts: [take("forest", 0), take("garden", 1.8), take("wing", 3.6)],
      sounds: [
        music(3.6, 5.4),
        ambience(0, 5.4, [[0, 0.6]]),
        effect("whoosh", 1.2, 2.4),
        effect("impact", 3.6, 5.2),
      ],
      poster: 0.7,
    },
  ),
  "sound-music-only": edit(
    "Une seule piste sous les images : la musique. Aucun son de tournage ne vient s’y ajouter.",
    {
      length: 4.8,
      cuts: run(["dunes", "towers", "sunset", "cliffs"], 0, 1.2),
      sounds: [music(0, 4.8)],
    },
  ),
  "sound-no-music": edit(
    "Pas de musique. À chaque plan, l’ambiance change franchement avec le lieu.",
    {
      length: 4.8,
      cuts: run(["forest", "cliffs", "river"], 0, 1.6),
      sounds: [
        ambience(0, 1.6),
        { ...ambience(1.6, 3.2), wave: "wind" },
        ambience(3.2, 4.8, undefined, 7),
      ],
    },
  ),
  "sound-bed": edit(
    "Une nappe d’ambiance court sous toute la séquence. Elle remplit les silences entre les phrases.",
    {
      length: 5.4,
      cuts: [take("rapids", 0, { look: [0.32, 0.45] }), take("fawnLive", 2), take("lantern", 3.9)],
      sounds: [voice(0.2, 1.7), voice(2.3, 3.5), voice(4.1, 5.2), ambience(0, 5.4, [[0, 0.3]])],
      notes: [
        { from: 1.7, to: 2.3, text: "Pas de trou" },
        { from: 3.5, to: 4.1, text: "Ici non plus" },
      ],
    },
  ),
  "sound-hits": edit("Un bruitage sec tombe sur l’apparition de chaque plan, à l’image près.", {
    length: 4.4,
    cuts: run(["cliff", "fawn", "garden", "sunset"], 0, 1.1),
    sounds: [0, 1.1, 2.2, 3.3].map((at) => effect("impact", at, at + 0.7)),
  }),
  "sound-radio": edit(
    "La même voix deux fois. D’abord entière, puis sans graves ni aigus, comme dans un petit haut-parleur. L’onde devient plus étroite.",
    {
      length: 5.4,
      cuts: [take("rapids", 0, { look: [0.32, 0.45] }), take("towers", 2.7)],
      sounds: [voice(0.2, 2.5), { ...voice(2.9, 5.2, [[2.9, 0.5]]), filter: "radio" }],
      notes: [
        { from: 0.2, to: 2.5, text: "Voix entière" },
        { from: 2.9, to: 5.2, text: "Voix filtrée" },
      ],
      poster: 0.7,
    },
  ),
  "sound-reactions": edit(
    "La musique porte les images. Deux fois, une réaction réelle perce par-dessus et la musique baisse un instant.",
    {
      length: 5.4,
      cuts: [take("sunset", 0), take("lantern", 1.2), take("towers", 2.4), take("fawn", 3.6)],
      sounds: [
        voice(1.2, 2),
        voice(3.6, 4.5),
        music(0, 5.4, [
          [0, 0.9],
          [1.1, 0.9],
          [1.2, 0.3],
          [2, 0.3],
          [2.2, 0.9],
          [3.5, 0.9],
          [3.6, 0.3],
          [4.5, 0.3],
          [4.7, 0.9],
        ]),
      ],
      poster: 0.3,
    },
  ),
};
