import { edit } from "./edit";
import type { Definition } from "./model";
import { ambience, music, take, voice } from "./shots-kit";
import { entries } from "./sound-entries";
import { impacts } from "./sound-impacts";
import { mixes } from "./sound-mixes";

/** Sound against picture. The clips are silent: waveforms show what would be heard. */

export const demos: Record<string, Definition> = {
  "sound-j-cut": edit(
    "On voit encore la femme qui écoute, mais la voix de l’homme a déjà commencé. L’image ne le rejoint qu’ensuite. Sur la timeline, le son dépasse avant la coupe.",
    {
      length: 4,
      cuts: [take("celia", 0), take("thom", 2, { look: [0.32, 0.45] })],
      sounds: [
        ambience(0, 1.2, [
          [0, 0.6],
          [1.2, 0.2],
        ]),
        voice(1.2, 4),
      ],
      notes: [{ from: 1.2, to: 2, text: "Le son arrive avant l’image" }],
      poster: 0.4,
    },
  ),
  "sound-l-cut": edit(
    "L’homme parle, puis l’image passe à la femme pendant qu’on l’entend encore. Sur la timeline, le son déborde après la coupe.",
    {
      length: 4,
      cuts: [take("thom", 0, { look: [0.32, 0.45] }), take("celia", 2)],
      sounds: [
        voice(0, 2.9),
        ambience(2.9, 4, [
          [2.9, 0.2],
          [4, 0.6],
        ]),
      ],
      notes: [{ from: 2, to: 2.9, text: "Le son continue après la coupe" }],
      poster: 0.6,
    },
  ),
  "sound-ducking": edit(
    "Quand la voix parle, la musique descend et reste discrète. Dès que la voix se tait, la musique remonte.",
    {
      length: 6,
      cuts: [take("cliffs", 0), take("trio", 1.4), take("dunes", 4.6)],
      sounds: [
        voice(1.4, 4.4),
        music(0, 6, [
          [0, 1],
          [1.1, 1],
          [1.4, 0.24],
          [4.4, 0.24],
          [4.9, 1],
          [6, 1],
        ]),
      ],
      notes: [{ from: 1.4, to: 4.4, text: "La musique laisse la place" }],
    },
  ),
  "sound-freeze": edit(
    "À chaque arrêt sur image, la musique s’arrête net et laisse la voix seule. Elle reprend quand l’image repart.",
    {
      length: 5.4,
      cuts: [
        take("rope", 0, { push: 0.08 }),
        take("rope", 1.8, { push: 0, zoom: 1.15 }),
        take("junkyard", 3.6, { push: 0.08 }),
      ],
      sounds: [voice(1.9, 3.4), music(0, 1.8), music(3.6, 5.4)],
      notes: [{ from: 1.8, to: 3.6, text: "Image figée, voix seule" }],
      overlay: (f) => {
        if (f.time >= 1.8 && f.time < 3.6) f.fx({ saturation: 0.15, contrast: 1.1 });
      },
      poster: 0.5,
    },
  ),
  "sound-fades": edit(
    "Le premier son s’éteint pendant que le suivant entre. Les courbes de volume se croisent, sans clic ni trou.",
    {
      length: 5,
      cuts: [take("forest", 0), take("dunes", 2.5)],
      sounds: [
        ambience(0, 3.2, [
          [0, 0],
          [0.6, 1],
          [1.9, 1],
          [3.2, 0],
        ]),
        music(1.9, 5, [
          [1.9, 0],
          [3.2, 1],
          [4.4, 1],
          [5, 0],
        ]),
      ],
      notes: [{ from: 1.9, to: 3.2, text: "Fondu croisé" }],
    },
  ),
  ...mixes,
  ...entries,
  ...impacts,
};
