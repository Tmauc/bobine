import { black, layer, rect, yellow } from "./drawing";
import { grids } from "./frame-grids";
import { insets } from "./frame-insets";
import { plates } from "./frame-plates";
import { shapes } from "./frame-shapes";
import { write } from "./lettering";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import { ease, noise, out, snap } from "./timing";

function framed(
  description: string,
  shot: ShotName,
  view: View,
  paint: (f: Frame) => void,
  options = {},
): Definition {
  return define(
    description,
    [shot],
    (f) => {
      f.shot(shot, { ...view, zoom: (view.zoom ?? 1.03) + 0.05 * f.t, at: f.time });
      paint(f);
    },
    { duration: 3.4, poster: 0.7, ...options },
  );
}

export const demos: Record<string, Definition> = {
  "frame-rounded": framed(
    "Une bordure noire aux quatre coins arrondis se referme autour de l’image et reste en place, comme le bord d’une pellicule.",
    "cliffs",
    {},
    ({ c, t, strength }) => {
      const edge = 34 * out(t, 0.1, 0.45) * strength;
      c.fillStyle = black;
      c.beginPath();
      c.rect(0, 0, 960, 540);
      c.roundRect(edge, edge, 960 - 2 * edge, 540 - 2 * edge, edge * 1.7);
      c.fill("evenodd");
    },
  ),
  "frame-bars": framed(
    "Deux bandes noires glissent en haut et en bas. Le cadre passe du format 16:9 à un format large de cinéma.",
    "bridge",
    { look: [0.45, 0.4] },
    ({ c, t }) => {
      const height = 69 * snap(t, 0.12, 0.6);
      rect(c, black, 0, 0, 960, height);
      rect(c, black, 0, 540 - height, 960, height);
    },
  ),
  "frame-square": framed(
    "Le cadre se resserre par les côtés, du 16:9 au 4:3, puis au carré.",
    "trio",
    { look: [0.33, 0.45] },
    ({ c, t }) => {
      const side = 120 * snap(t, 0.1, 0.4) + 90 * snap(t, 0.55, 0.85);
      rect(c, black, 0, 0, side, 540);
      rect(c, black, 960 - side, 0, side, 540);
      if (t > 0.42) write(c, t < 0.7 ? "4:3" : "1:1", 60, 288, { size: 44, stretch: "condensed" });
    },
  ),
  "frame-doorway": framed(
    "Tout le décor sombre s’efface autour de l’ouverture éclairée de la maison. L’homme est encadré par les murs, un cadre dans le cadre.",
    "house",
    { look: [0.41, 0.5], zoom: 1.02 },
    (f) => {
      const show = ease(f.t, 0.2, 0.55) - ease(f.t, 0.88, 1);
      const { c } = f;
      layer(c, () => {
        c.globalAlpha = 0.72 * show;
        c.fillStyle = black;
        c.beginPath();
        c.rect(0, 0, 960, 540);
        c.rect(362, 128, 354, 356);
        c.fill("evenodd");
        c.globalAlpha = show;
        c.strokeStyle = yellow;
        c.lineWidth = 5;
        c.strokeRect(362, 128, 354, 356);
      });
    },
    { poster: 0.75 },
  ),
  "frame-foreground": framed(
    "Des feuillages sombres et flous bordent le cadre, tout près de l’objectif. Ils bougent plus vite que le sujet net au fond.",
    "bridge",
    { look: [0.45, 0.4], zoom: 1.08 },
    (f) => {
      const small = 1 / 18;
      const leaves = f.sheet(({ c }) => {
        c.scale(small, small);
        c.translate(-90 * f.t, 0);
        for (let i = 0; i < 26; i++) {
          const left = i % 2 === 0;
          const y = 90 + i * 19;
          layer(c, () => {
            c.translate(left ? 20 + 130 * noise(i) * (y / 540) : 1010 - 90 * noise(i), y);
            c.rotate((left ? -0.5 : 3.7) + noise(i + 40) + 0.06 * Math.sin(f.t * 7 + i));
            c.fillStyle = ["#24401d", "#35592a", "#1a2f17"][i % 3] ?? black;
            c.beginPath();
            c.ellipse(70, 0, 120, 34, 0, 0, Math.PI * 2);
            c.fill();
          });
        }
      });
      const { width, height } = f.c.canvas;
      f.c.imageSmoothingQuality = "high";
      f.c.drawImage(leaves, 0, 0, width * small, height * small, 0, 0, 960, 540);
    },
  ),
  ...insets,
  ...plates,
  ...shapes,
  ...grids,
};
