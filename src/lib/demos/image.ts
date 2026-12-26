import { compare } from "./compare";
import { cameraMoves } from "./image-camera";
import { cleanup } from "./image-cleanup";
import { layers } from "./image-layers";
import { local } from "./image-local";
import { marks } from "./image-marks";
import { passer } from "./image-passer";
import { scenes } from "./image-scenes";
import { subjects } from "./image-subjects";
import type { Definition } from "./model";

/** Looks shown before and after a moving divider. */

export const demos: Record<string, Definition> = {
  "image-halation": compare(
    "Une ligne blanche traverse l’image. À droite de la ligne, un halo chaud déborde autour de la lanterne et adoucit ses contours.",
    "lantern",
    { glow: 1.15, threshold: 0.62, glowTint: [1, 0.52, 0.22] },
    { zoom: 1.55, look: [0.62, 0.35] },
  ),
  "image-vignette": compare(
    "Les bords et les coins de l’image s’assombrissent doucement à droite de la ligne. Le regard revient vers le centre.",
    "fawn",
    { vignette: 0.68 },
  ),
  "image-fringe": compare(
    "De fines franges rouges et bleues dédoublent les contours contrastés, de plus en plus fort vers les bords du cadre.",
    "garden",
    { fringe: 0.55 },
  ),
  "image-rays": compare(
    "Des faisceaux de lumière partent du soleil couchant et s’étirent à travers l’image.",
    "sunset",
    { rays: 1.5, center: [0.66, 0.32], threshold: 0.86, glowTint: [1, 0.8, 0.5], exposure: 0.72 },
  ),
  ...cameraMoves,
  ...cleanup,
  ...layers,
  ...local,
  ...marks,
  ...passer,
  ...scenes,
  ...subjects,
};
