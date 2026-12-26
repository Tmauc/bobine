import { createGradeTransform } from "../grade/pipeline";
import { LOOK_PRESETS } from "../grade/look";
import { tag } from "./before-after";
import { black, cyan, rect, yellow, type Area } from "./drawing";
import { bleach, flatten, linked, lumaOnly, sCurve, softToe } from "./grade-maps";
import { above, below, curvePanel, picture, study } from "./grade-study";
import { define, type Definition } from "./model";
import { ease } from "./timing";

/** Contrast and balance: the scope moves with the picture. */

const anchor = 1 / 3;
const toe = (t: number) => softToe(0.13 * ease(t, 0.14, 0.5), anchor);
const crushed = linked((x) => Math.max(0, (x - 0.075) / 0.925));

const primaries = (temperature: number, tint: number, saturation = 1) =>
  createGradeTransform({ ...LOOK_PRESETS.neutral, temperature, tint, saturation });
/** The white balance takes the cast away while the last node saturates everything. */
function balance(t: number) {
  const fixed = ease(t, 0.3, 0.48);
  const boost = ease(t, 0.1, 0.2) * (1 - ease(t, 0.55, 0.64));
  return primaries(0.12 * fixed, 0.24 * fixed, 1 + boost);
}

const halves = [
  { x: 0, name: "Canaux liés", color: yellow, map: linked },
  { x: 483, name: "Y seul", color: cyan, map: lumaOnly },
] as const;

export const contrasts: Record<string, Definition> = {
  "grade-bleach": study(
    "Une copie presque grise et contrastée se fond dans l’image. Les ombres durcissent, les parties claires du visage et des cheveux perdent leur couleur. Sur la forme d’onde, la trace s’étire vers le bas et vers le haut. À la fin, l’original revient à gauche.",
    "trio",
    {
      view: { look: [0.37, 0.4], zoom: 1 },
      grade: (t) => bleach(0.85 * ease(t, 0.14, 0.5)),
      panel(f) {
        f.scope({ kind: "waveform", to: above, from: picture });
        f.scope({ kind: "vectorscope", to: below, from: picture, zoom: 2 });
      },
      step: (t) => (t < 0.14 ? "Avant" : "Fusion Overlay"),
    },
  ),
  "grade-anchor": study(
    "Un point fixe est posé au premier tiers de la courbe. Seul le bas de la courbe se relève : les noirs bouchés des cheveux et de la veste s’adoucissent, le visage ne change presque pas. À la fin, l’original revient à gauche.",
    "thomStill",
    {
      view: { look: [0.33, 0.45], zoom: 1 },
      base: crushed,
      grade: (t) => linked(toe(t)),
      panel(f) {
        curvePanel(f.c, above, toe(f.t), yellow, anchor);
        f.scope({ kind: "waveform", to: below, from: picture });
      },
      step: (t) => (t < 0.14 ? "Avant" : "Le pied s’adoucit"),
    },
  ),
  "grade-luma": define(
    "La même image plate reçoit deux fois la même courbe en S. À gauche, canaux liés : les couleurs gonflent et la tache du vectorscope s’étale. À droite, sur Y seul : le contraste monte et la tache garde sa taille.",
    ["rope"],
    (f) => {
      const curve = sCurve(ease(f.t, 0.15, 0.7));
      for (const { x, name, color, map } of halves) {
        const area: Area = [x, 0, 477, 300];
        f.shot("rope", { area, look: [0.57, 0.4], zoom: 1.35 });
        f.recolor(linked(flatten(0.7)), area);
        f.recolor(map(curve), area);
        f.scope({ kind: "vectorscope", to: [x + 239, 306, 238, 234], from: area, zoom: 2 });
        curvePanel(f.c, [x, 306, 233, 234], curve, color);
        tag(f.c, name, x, 260);
      }
      rect(f.c, black, 477, 0, 6, 540);
    },
    { duration: 4, poster: 0.85 },
  ),
  "grade-balance": study(
    "Le visage paraît un peu malade sans qu’on sache pourquoi. Saturée à fond, l’image avoue une dominante verte. La balance des blancs la calme, puis la saturation revient à la normale. Sur le vectorscope, la tache glisse vers le centre.",
    "celiaStill",
    {
      view: { look: [0.62, 0.45], zoom: 1 },
      base: primaries(-0.12, -0.24),
      grade: balance,
      panel(f) {
        f.scope({ kind: "vectorscope", to: above, from: picture, zoom: 2 });
        f.scope({ kind: "waveform", to: below, from: picture });
      },
      step(t) {
        if (t < 0.1) return "Avant";
        if (t < 0.3) return "Saturation à fond";
        return t < 0.55 ? "Temp et Tint" : "Nœud coupé";
      },
      split: [0.72, 320],
      duration: 7,
    },
  ),
};
