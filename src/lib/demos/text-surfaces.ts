import { black, circle, clip, layer, rect, white, yellow } from "./drawing";
import { measure, write } from "./lettering";
import { define, type Definition } from "./model";
import { ease, index, noise, out, wobble } from "./timing";

/** Words printed on a page or an object. */

export const surfaces: Record<string, Definition> = {
  "text-page": define(
    "Le mot est collé sur la page inclinée d’un carnet. Il suit ses mouvements et sa perspective.",
    [],
    (f) => {
      rect(f.c, "#5b4a3d");
      layer(f.c, () => {
        const sway = wobble(f.time * 1.3) * 0.09;
        f.c.translate(480 + 40 * wobble(f.time * 0.9, 3), 280);
        f.c.transform(1, -0.12 + sway, 0.3 + sway, 0.86, 0, 0);
        rect(f.c, "#3d3129", -296, -196, 620, 420);
        rect(f.c, "#f3efe6", -310, -210, 620, 420);
        for (let i = 0; i < 9; i++) circle(f.c, "#5b4a3d", -280, -180 + i * 45, 8);
        write(f.c, "Mardi", 10, -40, { size: 120, color: black, stretch: "semi-expanded" });
        f.c.globalAlpha = ease(f.t, 0.2, 0.5);
        write(f.c, "tout recommencer", 10, 80, {
          size: 62,
          face: "serif",
          italic: true,
          weight: 400,
          color: "#a3341f",
        });
      });
    },
    { duration: 4, poster: 0.7 },
  ),
  "text-highlight": define(
    "Une page imprimée apparaît un court instant. Le mot prononcé se fait surligner en jaune, puis on revient au plan.",
    ["lantern"],
    (f) => {
      if (f.t < 0.2 || f.t > 0.84) {
        f.shot("lantern", { zoom: 1.04 + 0.05 * f.t, look: [0.35, 0.4] });
        return;
      }
      rect(f.c, "#f3efe6");
      const push = 1 + 0.08 * ease(f.t, 0.2, 0.84);
      f.c.translate(480, 270);
      f.c.scale(push, push);
      f.c.translate(-480, -270);
      const style = {
        size: 47,
        face: "serif",
        weight: 400,
        color: "#22201d",
        align: "left",
      } as const;
      const before = 130 + measure(f.c, "chercher le ", style);
      const strong = { ...style, weight: 700 } as const;
      const width = measure(f.c, "témoin", strong) + 20;
      rect(f.c, yellow, before - 10, 236, width * out(f.t, 0.38, 0.6), 58);
      write(f.c, "Ce soir-là, personne n’avait vu", 130, 130, style);
      write(f.c, "la lumière s’éteindre. Il fallait", 130, 205, style);
      write(f.c, "chercher le", 130, 280, style);
      write(f.c, "témoin", before, 280, strong);
      write(f.c, "qui était resté sur le pont,", 130, 355, style);
      write(f.c, "seul, jusqu’au matin.", 130, 430, style);
    },
    { duration: 3.2, poster: 0.65 },
  ),
  "text-keyword-pages": define(
    "Le même mot reste immobile au centre pendant que les pages, les polices et les fonds changent à chaque coupe.",
    [],
    (f) => {
      const step = index(f.t, 9);
      const papers = ["#f3efe6", "#d9dde0", "#f2c22e", "#ffffff", "#e6cdb6", "#45cbd6"];
      rect(f.c, papers[step % papers.length] ?? white);
      const face = (["serif", "text", "display"] as const)[step % 3] ?? "serif";
      const gray = "#8b857b";
      for (let row = -3; row <= 3; row++) {
        if (row === 0) continue;
        for (let i = 0, x = -60 * noise(step * 7 + row); x < 960; i++) {
          const w = 60 + 150 * noise(step * 31 + row * 7 + i);
          rect(f.c, gray, x, 262 + row * 86, w, 17);
          x += w + 22;
        }
      }
      const weight = step % 2 ? 700 : 400;
      write(f.c, "mémoire", 480, 302, { size: 118, face, weight, color: black });
    },
    { duration: 2.7, poster: 0.35 },
  ),
  "text-glasses": define(
    "Un mot apparaît en reflet dans les verres d’une paire de lunettes. Il est inversé et suit le mouvement du visage.",
    [],
    (f) => {
      const { c } = f;
      rect(c, "#d79a78");
      const x = 26 * wobble(f.time * 1.1);
      const y = 16 * wobble(f.time * 0.9, 5);
      c.translate(x, y);
      for (const left of [70, 520]) {
        layer(c, () => {
          c.beginPath();
          c.roundRect(left, 120, 370, 250, 90);
          c.fillStyle = "#16252b";
          c.fill();
          c.clip();
          c.globalAlpha = 0.25 + 0.6 * ease(f.t, 0.15, 0.5);
          c.translate(left + 185, 270);
          c.scale(-1, 1);
          write(c, "SORTIE", 0, 0 - x * 0.6, { size: 94, color: "#6fce6b" });
        });
        c.beginPath();
        c.roundRect(left, 120, 370, 250, 90);
        c.strokeStyle = "#0d0d0d";
        c.lineWidth = 20;
        c.stroke();
      }
      clip(c, 440, 0, 80, 540, () => {
        rect(c, "#0d0d0d", 430, 200, 100, 20);
      });
    },
    { duration: 3.6, poster: 0.7 },
  ),
};
