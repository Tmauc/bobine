import { boat, coast } from "./coast";
import { clip, cyan, layer, rect, red, white } from "./drawing";
import { define, type Definition } from "./model";
import { decay, index, out } from "./timing";

/** Fixed frames whose content changes. */

export const scenes: Record<string, Definition> = {
  "image-sky": define(
    "Le même décor reste fixe tandis que le ciel change d’un coup sur chaque temps : soir, plein jour, nuit, aube.",
    [],
    (f) => {
      coast(f.c, index(f.t, 4), f.time * 0.2, false);
      boat(f.c, 0.42 + 0.06 * f.t);
    },
    { duration: 3.6, poster: 0.6 },
  ),
  "image-time-slices": define(
    "Le même paysage fixe est découpé en bandes verticales. De gauche à droite, chaque bande montre un moment plus tardif de la journée.",
    [],
    (f) => {
      coast(f.c, 3, f.time * 0.15, false);
      [3, 1, 0, 2].forEach((scene, i) => {
        const height = 540 * out(f.t, 0.02 + i * 0.13, 0.26 + i * 0.13);
        clip(f.c, i * 240, i % 2 ? 540 - height : 0, 240, height, () => {
          coast(f.c, scene, f.time * 0.15, false);
        });
        if (i) rect(f.c, white, i * 240 - 2, 0, 4, 540);
      });
    },
    { duration: 3.4, poster: 0.9 },
  ),
  "image-day-night": define(
    "Un plan fixe de jour passe en version de nuit pendant quelques images, revient au jour, puis recommence.",
    ["bridge"],
    (f) => {
      f.shot("bridge", { zoom: 1.03 });
      const night = [0.24, 0.32, 0.56, 0.6, 0.66].findLastIndex((at) => f.t >= at);
      if (night % 2 !== 0 && f.t >= 0.24) return;
      if (f.t < 0.24 || f.t > 0.78) return;
      f.fx({
        exposure: 0.62,
        gain: [0.34, 0.52, 0.95],
        saturation: 0.6,
        contrast: 1.25,
        shadows: [0, 0.01, 0.06],
        vignette: 0.6,
      });
    },
    { duration: 3, poster: 0.28 },
  ),
  "image-stop-motion": define(
    "Le cadre ne bouge pas. Des voiliers s’ajoutent un par un, par à-coups, comme des objets posés entre deux photos.",
    [],
    (f) => {
      const step = Math.floor(f.time * 6);
      coast(f.c, 1, 0);
      for (let i = 0; i < Math.min(5, Math.floor(step / 3) + (step > 1 ? 1 : 0)); i++) {
        const settle = decay(step / 3, i, i + 1.5);
        layer(f.c, () => {
          f.c.translate((i - 0.6) * 152, [40, -34, 22, -48, 6][i] ?? 0);
          boat(f.c, 0.13, [red, cyan, "#f2c22e", "#ea6bb8", "#6fce6b"][i], 0.72 + 0.12 * settle);
        });
      }
    },
    { duration: 3.2, poster: 0.9 },
  ),
};
