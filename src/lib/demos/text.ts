import { red, yellow } from "./drawing";
import { type Lettering, write } from "./lettering";
import { define, type Definition } from "./model";
import { animated } from "./text-animated";
import { captions } from "./text-captions";
import { counters } from "./text-counters";
import { drawn } from "./text-drawn";
import { graphic } from "./text-graphic";
import { labels } from "./text-labels";
import { placed } from "./text-placed";
import { surfaces } from "./text-surfaces";
import { ease, out } from "./timing";
import { line, titled } from "./titles";

/** Titles over a shot. */

export const demos: Record<string, Definition> = {
  "text-stacked": titled(
    "Trois lignes de titre superposées mélangent une petite ligne fine, un mot énorme et une ligne en italique jaune.",
    "forest",
    {},
    (f) => {
      f.fx({ exposure: 0.7 });
      const style = { size: 40, face: "text", weight: 500 } as const;
      if (f.t > 0.12) write(f.c, "trois jours dans la", 480, 170, style);
      if (f.t > 0.26) write(f.c, "Brume", 480, 320, { size: 196, stretch: "expanded" });
      if (f.t > 0.4)
        write(f.c, "sans téléphone", 480, 400, {
          size: 66,
          face: "serif",
          weight: 400,
          italic: true,
          color: yellow,
        });
    },
  ),
  "text-serif": titled(
    "Un seul mot en capitales à empattements, avec beaucoup d’espace entre les lettres, s’affiche au centre et s’écarte très lentement.",
    "cliffs",
    {},
    (f) => {
      f.c.globalAlpha = ease(f.t, 0.08, 0.3);
      const spacing = 40 + 16 * f.t;
      write(f.c, "RIVAGE", 480 + spacing / 2, 300, {
        size: 84,
        face: "serif",
        weight: 400,
        spacing,
      });
    },
  ),
  "text-build": titled(
    "Les mots du titre s’ajoutent un par un, chacun directement à sa place finale, au rythme de la musique.",
    "city",
    { look: [0.3, 0.4] },
    (f) => {
      f.fx({ exposure: 0.58 });
      line(
        f,
        250,
        [
          ["La", 0.1],
          ["ville", 0.24],
        ],
        { size: 130 },
      );
      line(
        f,
        375,
        [
          ["ne", 0.38],
          ["dort", 0.52],
          ["pas", 0.66],
        ],
        { size: 130 },
      );
    },
  ),
  "text-behind": define(
    "Un titre immense passe derrière la tête de l’homme. Les lettres disparaissent derrière ses cheveux et ressortent de l’autre côté.",
    ["portrait"],
    (f) => {
      const view = { zoom: 1.02 };
      f.shot("portrait", view);
      const x = 480 + 240 * (1 - out(f.t, 0.05, 0.5)) - 12 * f.t;
      write(f.c, "PANIQUE", x, 270, { size: 168, stretch: "semi-expanded", color: yellow });
      f.shot("portrait", { ...view, mask: "portrait" });
    },
    { duration: 3.4, poster: 0.7 },
  ),
  "text-blend": titled(
    "Le titre rouge semble peint sur le sable : les ombres et les rides de la dune traversent les lettres.",
    "dunes",
    { zoom: 1.12, look: [0.5, 0.75] },
    (f) => {
      const style = { size: 218, stretch: "semi-expanded", color: red } as const;
      f.c.globalCompositeOperation = "multiply";
      write(f.c, "SABLE", 480, 486, style);
      f.c.globalCompositeOperation = "source-over";
      f.c.globalAlpha = 1 - ease(f.t, 0.25, 0.5);
      write(f.c, "SABLE", 480, 486, style);
    },
  ),
  "text-fade": titled(
    "Le titre passe doucement de transparent à opaque, puis reste fixe.",
    "dunes",
    {},
    (f) => {
      f.fx({ exposure: 0.68 });
      f.c.globalAlpha = ease(f.t, 0.12, 0.62) * f.strength;
      write(f.c, "Loin d’ici", 480, 240, { size: 128 });
    },
  ),
  "text-fonts": titled(
    "Le titre ne bouge pas, sauf un mot : il change de police plusieurs fois par seconde, tantôt plein, tantôt en contour.",
    "junkyard",
    { zoom: 1.1 },
    (f) => {
      f.fx({ exposure: 0.5 });
      write(f.c, "Tout peut", 480, 200, { size: 74 });
      const step = Math.min(11, Math.floor(f.time * 6));
      const looks: readonly Lettering[] = [
        { stretch: "ultra-expanded", size: 112 },
        { face: "serif", italic: true, weight: 400, size: 164 },
        { outline: 4, size: 150 },
        { stretch: "ultra-condensed", size: 210 },
        { face: "text", weight: 500, size: 150 },
        { face: "serif", weight: 700, outline: 4, size: 158 },
      ];
      const look = looks[step % looks.length];
      write(f.c, "changer", 480, 370, { ...look, color: yellow });
    },
  ),
  ...animated,
  ...captions,
  ...drawn,
  ...placed,
  ...graphic,
  ...counters,
  ...surfaces,
  ...labels,
};
