import { compare } from "./compare";
import type { Effect } from "./fx";
import { contrasts } from "./grade-contrast";
import { hues } from "./grade-hues";
import { moments } from "./grade-moments";
import type { Definition } from "./model";

const teal: Effect = {
  shadows: [-0.2, 0.06, 0.2],
  keep: 1,
  lights: [0.13, 0.03, -0.13],
  contrast: 1.2,
  saturation: 1.1,
};

export const demos: Record<string, Definition> = {
  "grade-teal-orange": compare(
    "À droite de la ligne, les ombres virent au bleu-vert et les lumières restent chaudes. La falaise au soleil se détache de la grotte.",
    "cliff",
    teal,
    { look: [0.37, 0.4], zoom: 1.15 },
  ),
  "grade-matte": compare(
    "Les noirs deviennent gris doux et le contraste baisse. L’image prend un aspect mat, un peu passé.",
    "garden",
    { lift: [0.15, 0.145, 0.16], contrast: 0.84, saturation: 0.78, gain: [0.98, 0.95, 0.9] },
  ),
  "grade-film": compare(
    "Des noirs denses, des lumières chaudes, un léger halo et du grain donnent à toute l’image une palette de pellicule.",
    "river",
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
  "grade-cold": compare(
    "La saturation baisse et toute l’image tire vers un bleu ardoise, avec des ombres profondes.",
    "cliffs",
    { saturation: 0.32, gain: [0.76, 0.95, 1.14], contrast: 1.18, exposure: 0.9 },
  ),
  "grade-warm": compare(
    "Les ombres restent profondes et neutres. Les lumières et les tons moyens prennent une chaleur ambrée.",
    "garden",
    { gain: [1.16, 0.99, 0.74], contrast: 1.22, lights: [0.05, 0.02, -0.04] },
  ),
  "grade-silhouette": compare(
    "L’exposition baisse jusqu’à ce que les rochers deviennent des ombres noires devant un ciel chaud et lumineux.",
    "cliffs",
    { contrast: 1.8, exposure: 0.8, saturation: 0.95, gain: [1.06, 0.97, 0.88] },
  ),
  ...moments,
  ...contrasts,
  ...hues,
};
