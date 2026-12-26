import { black, circle, clip, cyan, layer, rect, white } from "./drawing";
import { define, type Definition } from "./model";
import { ease, index } from "./timing";

/** Guides and shapes around a subject. */

export const shapes: Record<string, Definition> = {
  "frame-guides": define(
    "Trois plans se suivent en coupe franche. Les repères ne bougent pas : le regard du sujet tombe chaque fois au même croisement.",
    ["close", "rope", "junkyard"],
    (f) => {
      const views = [
        { shot: "close", look: [0.35, 0.42], zoom: 1.12 },
        { shot: "rope", look: [0.575, 0.36], zoom: 1.35 },
        { shot: "junkyard", look: [0.48, 0.27], zoom: 1.7 },
      ] as const;
      const view = views[index(f.t, 3)] ?? views[0];
      f.shot(view.shot, { ...view, land: [0.36, 0.4], at: f.time });
      const x = 960 * 0.36;
      const y = 540 * 0.4;
      rect(f.c, cyan, x - 1.5, 0, 3, 540);
      rect(f.c, cyan, 0, y - 1.5, 960, 3);
      f.c.strokeStyle = cyan;
      f.c.lineWidth = 6;
      f.c.beginPath();
      f.c.arc(x, y, 26, 0, Math.PI * 2);
      f.c.stroke();
    },
    { duration: 3.6, poster: 0.5 },
  ),
  "frame-porthole": define(
    "Le contour sombre d’un hublot encadre un paysage qui défile derrière la vitre.",
    ["cliffs"],
    (f) => {
      rect(f.c, "#15181b");
      layer(f.c, () => {
        f.c.beginPath();
        f.c.roundRect(300, 40, 360, 460, 170);
        f.c.clip();
        f.shot("cliffs", { zoom: 1.35, look: [0.25 + 0.5 * f.t, 0.45] });
      });
      f.c.beginPath();
      f.c.roundRect(292, 32, 376, 476, 178);
      f.c.strokeStyle = "#3a4046";
      f.c.lineWidth = 22;
      f.c.stroke();
      for (const x of [252, 708]) circle(f.c, "#3a4046", x, 270, 7);
    },
    { duration: 4 },
  ),
  "frame-iris": define(
    "Un diaphragme d’objectif s’incruste et tourne à l’intérieur de la pupille, sur un très gros plan d’œil.",
    [],
    (f) => {
      const { c } = f;
      rect(c, "#c98f72");
      layer(c, () => {
        c.beginPath();
        c.moveTo(60, 290);
        c.quadraticCurveTo(480, -90, 900, 270);
        c.quadraticCurveTo(480, 610, 60, 290);
        c.fillStyle = "#f3ece4";
        c.fill();
        c.clip();
        circle(c, "#2c5d6b", 480, 268, 196);
        circle(c, "#45cbd6", 480, 268, 178);
        circle(c, black, 480, 268, 112);
        const open = ease(f.t, 0.15, 0.45);
        c.translate(480, 268);
        c.rotate(f.t * 1.7);
        c.globalAlpha = open;
        for (let i = 0; i < 7; i++) {
          c.rotate((Math.PI * 2) / 7);
          c.fillStyle = i % 2 ? "#6d6d6d" : "#888888";
          c.beginPath();
          c.moveTo(108, 0);
          c.arc(0, 0, 108, 0, 1.1);
          c.lineTo(30 + 22 * Math.sin(f.t * 6), 34);
          c.closePath();
          c.fill();
        }
      });
      clip(c, 0, 0, 960, 540, () => {
        c.strokeStyle = "#40231a";
        c.lineWidth = 17;
        c.beginPath();
        c.moveTo(60, 290);
        c.quadraticCurveTo(480, -90, 900, 270);
        c.stroke();
        circle(c, white, 546, 200, 21);
      });
    },
    { duration: 3.4, poster: 0.7 },
  ),
};
