import { black, clip, rect, white } from "./drawing";
import { dose, type Effect } from "./fx";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { ease, index } from "./timing";

const night: Effect = { exposure: 0.6, gain: [0.4, 0.62, 1], saturation: 0.55, contrast: 1.2 };

export const moments: Record<string, Definition> = {
  "grade-night-vision": define(
    "L’image passe d’un coup en vert lumineux très contrasté, avec du grain et des bords sombres, puis revient.",
    ["garden"],
    (f) => {
      f.shot("garden", { zoom: 1.1 + 0.05 * f.t, look: [0.5, 0.5] });
      if (f.t < 0.3 || f.t > 0.82) return;
      const seed = Math.floor(f.time * 24);
      const tint = { gain: [0.18, 1, 0.3], shadows: [0, 0.05, 0], vignette: 1, grain: 0.16 };
      f.fx({ saturation: 0, exposure: 1.7, contrast: 1.2 });
      f.fx({ ...tint, seed, glow: 0.25 });
    },
    { duration: 3.2, poster: 0.6 },
  ),
  "grade-mono-hit": define(
    "L’image bascule en noir et blanc contrasté le temps d’une courte phrase, puis la couleur revient d’un coup.",
    ["sunset"],
    (f) => {
      f.shot("sunset", { zoom: 1.03 + 0.06 * f.t, look: [0.5, 0.45] });
      if (f.t < 0.32 || f.t > 0.72) return;
      f.fx({ saturation: 0, contrast: 1.5, exposure: 0.7, grain: 0.08 });
      write(f.c, "Et puis, plus rien", 480, 480, { size: 66, width: 880 });
    },
    { duration: 3.4, poster: 0.5 },
  ),
  "grade-selective": define(
    "Tout le décor perd ses couleurs. Seules les bannières rouges et orange gardent la leur.",
    ["lantern"],
    (f) => {
      f.shot("lantern", { zoom: 1.03 + 0.04 * f.t, look: [0.5, 0.45] });
      const amount = ease(f.t, 0.15, 0.55) * f.strength;
      f.fx({ saturation: 1 - amount, keep: 1, contrast: 1 + 0.12 * amount });
    },
    { duration: 3.4, poster: 0.7 },
  ),
  "grade-desaturate": define(
    "Les couleurs s’effacent progressivement jusqu’au noir et blanc.",
    ["fawn"],
    (f) => {
      f.shot("fawn", { zoom: 1.02 + 0.05 * f.t });
      f.fx({ saturation: 1 - ease(f.t, 0.1, 0.8) * f.strength });
    },
    { duration: 3.4, poster: 0.5 },
  ),
  "grade-log": define(
    "Un vrai plan log, plat et grisâtre, coupe sur la même scène étalonnée, contrastée et dense.",
    ["pagodaLog", "pagoda"],
    (f) => {
      const zoom = 1.04 + 0.05 * f.t;
      const done = f.t >= 0.46;
      f.shot(done ? "pagoda" : "pagodaLog", { zoom, look: [0.55, 0.45] });
      rect(f.c, done ? white : "#ababab", 0, 484, done ? 214 : 112, 56);
      const style = { size: 32, align: "left", color: black } as const;
      write(f.c, done ? "Étalonné" : "Log", 22, 523, style);
    },
    { duration: 3, poster: 0.7 },
  ),
  "grade-split": define(
    "Une ligne verticale sépare la même scène : à gauche le plan log, à droite le plan étalonné. La ligne se déplace puis se pose au centre.",
    ["pagodaLog", "pagoda"],
    (f) => {
      const view = { zoom: 1.04, look: [0.55, 0.45] } as const;
      f.shot("pagodaLog", view);
      const x = 960 * (0.88 - 0.7 * ease(f.t, 0.08, 0.5) + 0.32 * ease(f.t, 0.58, 0.9));
      clip(f.c, x, 0, 960 - x, 540, () => {
        f.shot("pagoda", view);
      });
      rect(f.c, white, x - 2, 0, 4, 540);
    },
    { duration: 4, poster: 0.9 },
  ),
  "grade-palettes": define(
    "Quatre scènes en coupes franches : froide, chaude, froide, chaude. La couleur dominante change à chaque lieu.",
    ["towers", "pagoda", "forest", "dunes"],
    (f) => {
      const scene = index(f.t, 4);
      const shot = (["towers", "pagoda", "forest", "dunes"] as const)[scene] ?? "towers";
      f.shot(shot, { zoom: 1.03 + 0.05 * ((f.t * 4) % 1), look: [0.42, 0.5] });
      const cold = scene % 2 === 0;
      const warm = { gain: [1.12, 0.98, 0.8], contrast: 1.1 };
      f.fx(cold ? { gain: [0.8, 0.98, 1.12], contrast: 1.12 } : warm);
    },
    { duration: 4, poster: 0.35 },
  ),
  "grade-match": define(
    "Deux plans côte à côte ne vont pas ensemble : l’un est trop clair et vert, l’autre sombre et bleu. Leurs réglages glissent jusqu’à la même exposition et les mêmes teintes.",
    ["river", "cliff"],
    (f) => {
      const off = 1 - ease(f.t, 0.25, 0.75);
      f.shot("river", { area: [0, 0, 478, 540], look: [0.28, 0.4], zoom: 1.05 });
      f.shot("cliff", { area: [482, 0, 478, 540], look: [0.36, 0.4], zoom: 1.05 });
      const left = { exposure: 1.4, gain: [1.02, 1.08, 0.78], contrast: 0.85 };
      const right = { ...night, exposure: 0.72, gain: [0.62, 0.8, 1.15] };
      const base = f.sheet((sheet) => {
        sheet.c.drawImage(f.c.canvas, 0, 0, 960, 540);
        sheet.fx(dose(right, off), [482, 0, 478, 540]);
      });
      f.fx(dose(left, off), [0, 0, 478, 540]);
      clip(f.c, 482, 0, 478, 540, () => {
        f.c.drawImage(base, 0, 0, 960, 540);
      });
      rect(f.c, black, 478, 0, 4, 540);
    },
    { duration: 3.8, poster: 0.15 },
  ),
};
