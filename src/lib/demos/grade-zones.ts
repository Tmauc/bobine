import { dot, LUMA, mapRGB } from "../grade/vector";
import { layer, rect, yellow } from "./drawing";
import { compressHue, mix, zone } from "./grade-maps";
import { above, below, picture, study } from "./grade-study";
import { within } from "./masks";
import type { Recolor } from "./fx-cube";
import type { Definition } from "./model";
import { ease } from "./timing";

/** One part of the picture alone: by its brightness, then by its hue. */

/** The zone starts high, on the brightest pixels only, then reaches the banners. */
const least = (t: number) => 0.62 - 0.44 * ease(t, 0.16, 0.42);
const falloff = 0.14;
const covered = (t: number) => ease(t, 0.06, 0.12) * (1 - ease(t, 0.5, 0.58));
const lifted = (t: number) => 0.7 * ease(t, 0.56, 0.7);

const skinTone = 2.2;
const portraitView = { area: picture, look: [0.5, 0.42], zoom: 1 } as const;
/** Pink shadows and green lights, spread on purpose so that there is something to bring together. */
const uneven: Recolor = ([r, g, b]) => {
  const tilt = 0.5 * (dot([r, g, b], LUMA) - 0.5);
  return [r * (1 - tilt * 0.6), g * (1 + tilt), b * (1 - tilt)];
};

export const zones: Record<string, Definition> = {
  "grade-zone": study(
    "En jaune, les pixels que la zone Highlight touche. D’abord la fenêtre de la lanterne seulement. Son seuil descend dans l’histogramme jusqu’à couvrir les bannières. Le jaune s’efface, puis l’exposition de la zone monte : les bannières s’éclairent et le fond sombre ne bouge presque pas.",
    "lantern",
    {
      view: { look: [0.45, 0.5], zoom: 1 },
      grade: (t) => (rgb) => {
        const share = zone(dot(rgb, LUMA), least(t), falloff);
        const lit = mapRGB(rgb, (value) => value * (1 + lifted(t) * share));
        return mix(lit, [0.95, 0.76, 0.18], share * covered(t) * 0.8);
      },
      panel(f, before) {
        const [x, y, w, h] = above;
        f.scope({ kind: "histogram", to: above, from: picture, source: before });
        layer(f.c, () => {
          f.c.globalAlpha = 0.3;
          f.c.fillStyle = yellow;
          f.c.beginPath();
          f.c.moveTo(x + w * least(f.t), y + h);
          f.c.lineTo(x + w * (least(f.t) + falloff), y + 40);
          f.c.lineTo(x + w, y + 40);
          f.c.lineTo(x + w, y + h);
          f.c.fill();
        });
        rect(f.c, yellow, x + w * least(f.t) - 2, y + 40, 4, h - 40);
        if (covered(f.t) === 0 || f.t < 0.12)
          f.scope({ kind: "waveform", to: below, from: picture });
        else f.scope({ kind: "waveform", to: below, from: picture, source: before });
      },
      step(t) {
        if (t < 0.06) return "Avant";
        if (t < 0.16) return "La fenêtre seule";
        return t < 0.56 ? "Le seuil descend" : "Exposition montée";
      },
      split: [0.78, 330],
      duration: 6.5,
    },
  ),
  "grade-skin": study(
    "Le pelage d’un faon, dont les teintes ont été dispersées exprès, du rose au vert. Elles se rapprochent à mi-chemin d’une couleur choisie. Seul le faon détouré change. Sur le vectorscope, l’éventail des teintes se referme. Le geste est le même sur une peau.",
    "fawn",
    {
      view: portraitView,
      base: uneven,
      grade: () => (rgb) => rgb,
      panel(f, before) {
        const subject = { shot: "fawn", mask: "fawn", view: portraitView } as const;
        const after = within(f, subject, (sheet) => {
          sheet.c.drawImage(before, 0, 0, 960, 540);
          sheet.recolor(compressHue(skinTone, 0.55 * ease(f.t, 0.16, 0.52)), picture);
        });
        f.c.drawImage(after, 0, 0, 960, 540);
        const shared = { kind: "vectorscope", from: picture, zoom: 2 } as const;
        // One sheet only: a fifth one would erase the starting picture.
        const original = f.sheet((sheet) => {
          sheet.shot("fawn", { ...portraitView, mask: "fawn" });
          sheet.recolor(uneven, picture);
        });
        f.scope({ ...shared, to: above, source: original, label: "Avant" });
        f.scope({ ...shared, to: below, source: after, label: "Après" });
      },
      step: (t) => (t < 0.16 ? "Avant" : "Teintes resserrées"),
    },
  ),
};
