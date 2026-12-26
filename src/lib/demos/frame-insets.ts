import { type Area, black, rect, white } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { index, out } from "./timing";

/** A smaller or altered picture inside the frame. */

export const insets: Record<string, Definition> = {
  "frame-inset": define(
    "Une vignette nette apparaît au centre, par-dessus le même genre de plan agrandi et flouté qui remplit le fond.",
    ["cliffs", "sunset"],
    (f) => {
      f.shot("cliffs", { zoom: 1.2 + 0.05 * f.t });
      f.fx({ defocus: 0.045, exposure: 0.7 });
      const size = 0.62 * out(f.t, 0.12, 0.42);
      if (size <= 0) return;
      const area: Area = [480 - 480 * size, 270 - 270 * size, 960 * size, 540 * size];
      f.shot("sunset", { area, zoom: 1.04 + 0.08 * f.t, look: [0.55, 0.45] });
    },
    { duration: 3.4, poster: 0.7 },
  ),
  "frame-reaction": define(
    "La scène commentée remplit l’écran. En haut à droite, une vignette montre qui la regarde, ici un faon.",
    ["koi", "fawnLive"],
    (f) => {
      f.shot("koi", { at: f.time });
      const x = 612 + 360 * (1 - out(f.t, 0.08, 0.3));
      rect(f.c, white, x - 5, 27, 330, 190);
      f.shot("fawnLive", {
        area: [x, 32, 320, 180],
        at: f.time * 0.7,
        look: [0.55, 0.3],
        zoom: 1.7,
      });
    },
    { duration: 3.2, poster: 0.7 },
  ),
  "frame-camcorder": define(
    "Au milieu d’une vidéo large, un plan bref passe en 4:3, plus doux, plus granuleux et plus coloré, entre deux bandes noires.",
    ["river", "cliff", "towers"],
    (f) => {
      const scene = index(f.t, 3);
      if (scene !== 1) {
        f.shot(scene ? "towers" : "river", { zoom: 1.03 + 0.05 * f.t, look: [0.42, 0.4] });
        return;
      }
      f.shot("cliff", { area: [120, 0, 720, 540], look: [0.38, 0.4], zoom: 1.05 + 0.1 * f.t });
      const seed = Math.floor(f.time * 24);
      f.fx({ defocus: 0.0025, saturation: 1.3, contrast: 0.92, gain: [1.08, 1, 0.88] });
      f.fx({ grain: 0.12, seed, tear: 0.02, fringe: 0.4, lift: [0.05, 0.04, 0.07] });
      rect(f.c, black, 0, 0, 120, 540);
      rect(f.c, black, 840, 0, 120, 540);
      const style = { size: 30, face: "text", weight: 700, align: "left" } as const;
      write(f.c, "PLAY  0:14", 150, 58, style);
    },
    { duration: 3.6, poster: 0.5 },
  ),
  "frame-fisheye": define(
    "L’image se courbe et se referme en un disque, seul au milieu d’un écran noir.",
    ["garden"],
    (f) => {
      const closing = out(f.t, 0.1, 0.4);
      const zoom = 1.02 + 0.2 * closing;
      f.shot("garden", { zoom: 1.02 });
      f.fx({ bulge: 1.5 * closing * f.strength, zoom, angle: 0.06 * (f.t - 0.5) });
      const radius = 600 - 338 * closing;
      f.c.fillStyle = black;
      f.c.beginPath();
      f.c.rect(0, 0, 960, 540);
      f.c.arc(480, 270, radius, 0, Math.PI * 2);
      f.c.fill("evenodd");
    },
    { duration: 3, poster: 0.6 },
  ),
  "frame-monitor": define(
    "Un écran posé sur un bureau lit la vidéo. On voit l’image dans l’image, avec son titre au-dessus.",
    ["sunset", "lantern"],
    (f) => {
      f.shot("lantern", { zoom: 1.6 });
      f.fx({ defocus: 0.07, exposure: 0.55 });
      rect(f.c, "#111111", 0, 446, 960, 94);
      rect(f.c, "#2b2b2b", 432, 400, 96, 60);
      rect(f.c, "#2b2b2b", 360, 452, 240, 14);
      rect(f.c, "#0a0a0a", 180, 66, 600, 350);
      f.shot("sunset", { area: [192, 78, 576, 324], zoom: 1.02 + 0.3 * f.t, look: [0.57, 0.4] });
      write(f.c, "Première version", 480, 46, { size: 34 });
    },
    { duration: 3.4, poster: 0.6 },
  ),
};
