import { type Area, black, clip, rect } from "./drawing";
import type { ShotName } from "./media";
import { define, type Definition, type Frame } from "./model";
import { decay, out } from "./timing";

type Tile = readonly [shot: ShotName, look: number, zoom?: number];

function tile(f: Frame, [shot, look, zoom = 1.05]: Tile, area: Area) {
  f.shot(shot, { area, look: [look, 0.42], zoom: zoom + 0.05 * f.t, at: f.time * 0.6 });
}

const four: readonly Tile[] = [
  ["bridge", 0.45],
  ["rope", 0.55],
  ["dunes", 0.35],
  ["city", 0.3],
];

/** Tiles arriving one by one from alternate sides. */
function tiles(f: Frame, list: readonly Tile[], area: (i: number) => Area, vertical = false) {
  rect(f.c, black);
  list.forEach((entry, i) => {
    const arrive = i === 0 ? 0 : 1 - out(f.t, i * 0.14 - 0.04, i * 0.14 + 0.18);
    const [x, y, w, h] = area(i);
    const side = i % 2 ? 1 : -1;
    if (arrive >= 1) return;
    clip(f.c, x, y, w, h, () => {
      tile(
        f,
        entry,
        vertical ? [x, y + side * h * arrive, w, h] : [x + side * w * arrive, y, w, h],
      );
    });
  });
}

export const grids: Record<string, Definition> = {
  "frame-grid": define(
    "Quatre plans occupent chacun un quart de l’écran. Ils arrivent l’un après l’autre, puis jouent ensemble.",
    four.map(([shot]) => shot),
    (f) => {
      tiles(f, four, (i) => [(i % 2) * 482, Math.floor(i / 2) * 272, 478, 268]);
    },
    { duration: 3.6, poster: 0.85 },
  ),
  "frame-rows": define(
    "Trois bandes horizontales empilées bord à bord montrent trois plans en même temps.",
    ["city", "dunes", "forest"],
    (f) => {
      const list: readonly Tile[] = [
        ["city", 0.4],
        ["dunes", 0.35],
        ["forest", 0.6],
      ];
      tiles(f, list, (i) => [0, i * 181, 960, 178]);
    },
    { duration: 3.4, poster: 0.8 },
  ),
  "frame-columns": define(
    "Trois bandes verticales égales, côte à côte, se remplissent de gauche à droite.",
    ["bridge", "rope", "portrait"],
    (f) => {
      const list: readonly Tile[] = [
        ["bridge", 0.31, 1.1],
        ["rope", 0.59],
        ["portrait", 0.5],
      ];
      tiles(f, list, (i) => [i * 321, 0, 318, 540], true);
    },
    { duration: 3.4, poster: 0.8 },
  ),
  "frame-mosaic": define(
    "Sept rectangles de tailles différentes montrent la même scène sous plusieurs cadrages et remplissent tout l’écran.",
    ["bridge", "robot"],
    (f) => {
      const parts: readonly (readonly [Area, Tile])[] = [
        [
          [0, 0, 400, 330],
          ["bridge", 0.32, 1.7],
        ],
        [
          [400, 0, 330, 180],
          ["bridge", 0.53, 2.6],
        ],
        [
          [730, 0, 230, 330],
          ["robot", 0.37, 1.5],
        ],
        [
          [400, 180, 330, 150],
          ["bridge", 0.4, 3.4],
        ],
        [
          [0, 330, 270, 210],
          ["robot", 0.65, 1.9],
        ],
        [
          [270, 330, 400, 210],
          ["bridge", 0.45, 1],
        ],
        [
          [670, 330, 290, 210],
          ["robot", 0.36, 2.7],
        ],
      ];
      parts.forEach(([[x, y, w, h], entry], i) => {
        if (f.t < i * 0.09) return;
        tile(f, entry, [x, y, w - 3, h - 3]);
      });
    },
    { duration: 3.4, poster: 0.85 },
  ),
  "frame-sync": define(
    "Trois bandes attendent, figées. Au même instant, elles se mettent toutes en mouvement.",
    ["walk", "landing", "wide"],
    (f) => {
      const go = Math.max(0, f.t - 0.42) * 4;
      const list = [
        ["walk", 0.38],
        ["landing", 0.5],
        ["wide", 0.6],
      ] as const;
      list.forEach(([shot, look], i) => {
        const zoom = 1.05 + 0.1 * decay(f.t, 0.42, 0.7);
        f.shot(shot, { area: [i * 321, 0, 318, 540], look: [look, 0.45], at: 0.2 + go, zoom });
      });
      if (f.t < 0.42) f.fx({ saturation: 0.2, exposure: 0.62 });
    },
    { duration: 4, poster: 0.6 },
  ),
};
