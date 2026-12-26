import { rect, white } from "./drawing";
import { dose, type Effect } from "./fx";
import { cameraMoves } from "./image-camera";
import { layers } from "./image-layers";
import { marks } from "./image-marks";
import { scenes } from "./image-scenes";
import { subjects } from "./image-subjects";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import { snap } from "./timing";

/** White divider moving over the picture: the effect is on its right. */
export function split(f: Frame, effect: Effect, travel = 0.84) {
  const x = 960 * (1 - snap(f.t, 0.12, 0.62) * travel);
  f.fx(effect, [x, 0, 960 - x, 540]);
  if (x < 958) rect(f.c, white, x - 2, 0, 4, 540);
}

function look(description: string, shot: ShotName, effect: Effect, view: View = {}): Definition {
  return define(
    description,
    [shot],
    (f) => {
      f.shot(shot, { ...view, zoom: (view.zoom ?? 1.02) + 0.04 * f.t });
      split(f, dose({ ...effect, seed: Math.floor(f.time * 24) }, f.strength));
    },
    { duration: 4, poster: 0.36 },
  );
}

export const demos: Record<string, Definition> = {
  "image-halation": look(
    "Une ligne blanche traverse l’image. À droite de la ligne, un halo chaud déborde autour des lampes et adoucit leurs contours.",
    "house",
    { glow: 1.15, threshold: 0.62, glowTint: [1, 0.52, 0.22] },
    { zoom: 1.55, look: [0.38, 0.62] },
  ),
  "image-vignette": look(
    "Les bords et les coins de l’image s’assombrissent doucement à droite de la ligne. Le regard revient vers le centre.",
    "portrait",
    { vignette: 0.68 },
  ),
  "image-fringe": look(
    "De fines franges rouges et bleues dédoublent les contours contrastés, de plus en plus fort vers les bords du cadre.",
    "junkyard",
    { fringe: 0.55 },
  ),
  "image-rays": look(
    "Des faisceaux de lumière partent des fenêtres éclairées et traversent l’image en diagonale.",
    "rope",
    { rays: 2.6, center: [0.86, 0.86], threshold: 0.62, glowTint: [1, 0.84, 0.55], exposure: 0.82 },
  ),
  ...cameraMoves,
  ...layers,
  ...marks,
  ...scenes,
  ...subjects,
};
