import { dot, LUMA, mapRGB } from "../grade/vector";
import { layer, rect, yellow } from "./drawing";
import { compressHue, mix, zone } from "./grade-maps";
import { above, below, picture, study } from "./grade-study";
import { within } from "./masks";
import type { Definition } from "./model";
import { ease } from "./timing";

/** Skin alone: by its brightness, then by its hue. */

/** The zone starts high, on the brightest pixels only, then reaches the skin. */
const least = (t: number) => 0.62 - 0.18 * ease(t, 0.16, 0.42);
const falloff = 0.14;
const covered = (t: number) => ease(t, 0.06, 0.12) * (1 - ease(t, 0.5, 0.58));
const lifted = (t: number) => 0.24 * ease(t, 0.56, 0.7);

const skinTone = 2.2;
const portraitView = { area: picture, look: [0.5, 0.42], zoom: 1 } as const;

export const zones: Record<string, Definition> = {
  "grade-zone": study(
    "En jaune, les pixels que la zone Highlight touche. D’abord quelques éclats seulement. Son seuil descend dans l’histogramme jusqu’à couvrir le visage. Le jaune s’efface, puis l’exposition de la zone monte : la peau s’éclaire et le fond sombre ne bouge presque pas.",
    "celiaStill",
    {
      view: { look: [0.62, 0.45], zoom: 1 },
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
        if (t < 0.16) return "Quelques éclats";
        return t < 0.56 ? "Le seuil descend" : "Exposition montée";
      },
      split: [0.78, 330],
      duration: 6.5,
    },
  ),
  "grade-skin": study(
    "Un visage éclairé en rose et en violet, avec des teintes de peau inégales. Elles se rapprochent à mi-chemin d’une couleur de peau choisie. Seul le visage détouré change. Sur le vectorscope, l’éventail des teintes se referme vers la ligne de peau.",
    "portrait",
    {
      view: portraitView,
      grade: () => (rgb) => rgb,
      panel(f, before) {
        const subject = { shot: "portrait", mask: "portrait", view: portraitView } as const;
        const after = within(f, subject, (sheet) => {
          sheet.c.drawImage(before, 0, 0, 960, 540);
          sheet.recolor(compressHue(skinTone, 0.55 * ease(f.t, 0.16, 0.52)), picture);
        });
        f.c.drawImage(after, 0, 0, 960, 540);
        const shared = { kind: "vectorscope", from: picture, zoom: 2 } as const;
        const original = f.sheet((sheet) => {
          sheet.shot("portrait", { ...portraitView, mask: "portrait" });
        });
        f.scope({ ...shared, to: above, source: original, label: "Avant" });
        f.scope({ ...shared, to: below, source: after, label: "Après" });
      },
      step: (t) => (t < 0.16 ? "Avant" : "Teintes resserrées"),
    },
  ),
};
