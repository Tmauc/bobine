import { black, circle, white, yellow } from "./drawing";
import { edit } from "./edit";
import { write } from "./lettering";
import type { Definition } from "./model";
import { hooks } from "./opening-hooks";
import { slow } from "./opening-slow";
import { effect, music, run, take } from "./shots-kit";
import { ease } from "./timing";

/** First seconds of a video. */

export const demos: Record<string, Definition> = {
  "opening-action": edit(
    "La vidéo démarre en plein mouvement, sur l’homme suspendu à sa corde. Pas de titre, pas de fondu, pas d’attente.",
    {
      length: 4,
      cuts: [
        take("rope", 0, { push: 0.22 }),
        take("descent", 1.3, { push: 0 }),
        take("landing", 2.9, { push: 0 }),
      ],
      sounds: [effect("whoosh", 0, 1.3), effect("impact", 2.9, 4)],
      notes: [{ from: 0, to: 1.3, text: "Première image, déjà l’action" }],
      poster: 0.12,
    },
  ),
  "opening-late-title": edit(
    "Le premier plan vit une seconde et demie sans aucun texte. Le titre arrive ensuite, reste un moment et repart.",
    {
      length: 5,
      cuts: [take("dunes", 0), take("junkyard", 4.2)],
      overlay: (f, area) => {
        const show = ease(f.time, 1.5, 1.9) - ease(f.time, 3.6, 4);
        if (show <= 0) return;
        f.fx({ exposure: 1 - 0.3 * show }, area);
        const [, , w, h] = area;
        f.c.globalAlpha = show;
        write(f.c, "Sable", w / 2, h / 2 + 46, { size: 150, stretch: "expanded" });
      },
      notes: [
        { from: 0, to: 1.5, text: "Sans texte" },
        { from: 1.5, to: 4, text: "Titre" },
      ],
    },
  ),
  "opening-black-flashes": edit(
    "Des plans très brefs clignotent entre de courtes images noires. Le titre, lui, reste fixe devant.",
    {
      length: 4.1,
      cuts: [
        ...(["rope", "city", "portrait", "rocket", "junkyard"] as const).flatMap((shot, i) => [
          take(shot, i * 0.5),
          { start: i * 0.5 + 0.3 },
        ]),
        take("dunes", 2.5),
      ],
      sounds: [music(0, 4.1)],
      overlay: (f, [, , w, h]) => {
        if (f.time < 3.1)
          write(f.c, "Orage", w / 2, h / 2 + 44, { size: 140, stretch: "expanded" });
      },
      poster: 0.25,
    },
  ),
  "opening-place-cards": edit(
    "Les deux premiers plans affichent d’abord la durée du voyage, puis le lieu. Le rythme s’accélère ensuite.",
    {
      length: 5.4,
      cuts: [take("dunes", 0), take("cliffs", 1.5), ...run(["bridge", "city", "rope", "robot"], 3)],
      sounds: [music(0, 5.4)],
      overlay: (f, area, cut) => {
        const text = ["72 heures", "au bord de l’eau"][cut];
        if (!text) return;
        f.fx({ exposure: 0.65 }, area);
        const [, , w, h] = area;
        write(f.c, text, w / 2, h / 2 + 30, { size: 92 });
      },
      poster: 0.12,
    },
  ),
  "opening-motif": edit(
    "Quatre plans du même motif, un visage au centre, se suivent en moins de deux secondes. Seul le visage change.",
    {
      length: 3,
      cuts: [
        take("portrait", 0, { zoom: 1.05 }),
        take("rope", 0.45, { look: [0.585, 0.33], zoom: 2.3 }),
        take("celia", 0.9, { look: [0.57, 0.5], zoom: 1.4, push: 0 }),
        take("close", 1.35, { look: [0.34, 0.47], zoom: 1.35, push: 0 }),
        take("bridge", 1.8),
      ],
      sounds: [music(0, 3)],
      notes: [{ from: 0, to: 1.8, text: "Même motif, au centre" }],
      poster: 0.2,
    },
  ),
  "opening-play": edit(
    "Un gros bouton de lecture s’enfonce sur un écran. Au même instant, le premier plan et la musique partent.",
    {
      length: 4.2,
      cuts: [{ start: 0 }, ...run(["rope", "city", "rocket", "dunes", "junkyard"], 1.2)],
      sounds: [effect("impact", 1, 1.2), music(1.2, 4.2)],
      overlay: (f, [, , w, h], cut) => {
        if (cut > 0) return;
        const press = ease(f.time, 0.75, 1) * 0.16;
        circle(f.c, press > 0.1 ? yellow : white, w / 2, h / 2, 104 * (1 - press));
        f.c.fillStyle = black;
        f.c.beginPath();
        f.c.moveTo(w / 2 - 28, h / 2 - 44);
        f.c.lineTo(w / 2 + 48, h / 2);
        f.c.lineTo(w / 2 - 28, h / 2 + 44);
        f.c.fill();
      },
      notes: [{ from: 1.2, to: 4.2, text: "Lecture" }],
      poster: 0.18,
    },
  ),
  ...hooks,
  ...slow,
};
