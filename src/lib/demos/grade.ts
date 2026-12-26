import { dose, type Effect } from "./fx";
import { moments } from "./grade-moments";
import { split } from "./image";
import type { ShotName } from "./media";
import { define, type Definition, type View } from "./model";

function graded(description: string, shot: ShotName, effect: Effect, view: View = {}): Definition {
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

const teal: Effect = {
  shadows: [-0.06, 0.015, 0.07],
  lights: [0.09, 0.02, -0.08],
  contrast: 1.16,
  saturation: 1.05,
};

export const demos: Record<string, Definition> = {
  "grade-teal-orange": graded(
    "À droite de la ligne, les ombres virent au bleu-vert et les lumières restent chaudes. Le visage se détache du fond.",
    "rope",
    { ...teal, shadows: [-0.12, 0.03, 0.13] },
    { look: [0.55, 0.4] },
  ),
  "grade-matte": graded(
    "Les noirs deviennent gris doux et le contraste baisse. L’image prend un aspect mat, un peu passé.",
    "junkyard",
    { lift: [0.15, 0.145, 0.16], contrast: 0.84, saturation: 0.78, gain: [0.98, 0.95, 0.9] },
  ),
  "grade-film": graded(
    "Des noirs denses, des lumières chaudes, un léger halo et du grain donnent à toute l’image une palette de pellicule.",
    "bridge",
    {
      contrast: 1.2,
      saturation: 0.82,
      gain: [1.02, 0.97, 0.84],
      shadows: [-0.02, 0.012, 0.012],
      glow: 0.35,
      threshold: 0.75,
      glowTint: [1, 0.55, 0.3],
      grain: 0.13,
    },
    { look: [0.45, 0.4] },
  ),
  "grade-cold": graded(
    "La saturation baisse et toute l’image tire vers un bleu ardoise, avec des ombres profondes.",
    "cliffs",
    { saturation: 0.32, gain: [0.76, 0.95, 1.14], contrast: 1.18, exposure: 0.9 },
  ),
  "grade-warm": graded(
    "Les ombres restent profondes et neutres. Les lumières et les tons moyens prennent une chaleur ambrée.",
    "junkyard",
    { gain: [1.16, 0.99, 0.74], contrast: 1.22, lights: [0.05, 0.02, -0.04] },
  ),
  "grade-silhouette": graded(
    "L’exposition baisse jusqu’à ce que les rochers deviennent des ombres noires devant un ciel chaud et lumineux.",
    "cliffs",
    { contrast: 1.95, exposure: 0.78, saturation: 1.35, gain: [1.15, 0.95, 0.8] },
  ),
  ...moments,
};
