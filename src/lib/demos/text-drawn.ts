import { black, type Context, layer, rect, white, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { between, ease, noise, out } from "./timing";
import { titled } from "./titles";

type Stroke = readonly [path: string, length: number];
/** The word "ici" and a sketched sun, one stroke after the other. */
const word: readonly Stroke[] = [
  ["M250 250C246 290 240 330 262 342C282 350 300 330 312 306", 150],
  ["M256 196L258 199", 5],
  ["M404 262C380 236 330 258 330 304C330 350 384 356 420 318", 210],
  ["M452 250C448 290 442 330 464 342C484 350 502 330 514 306", 150],
  ["M458 196L460 199", 5],
];
const sun: readonly Stroke[] = [
  ["M760 268C760 232 716 218 690 240C660 266 676 316 716 318C748 318 764 296 760 262", 270],
  ["M716 190L714 158", 34],
  ["M784 214L808 192", 34],
  ["M800 276L834 282", 36],
  ["M770 334L792 360", 36],
  ["M706 350L700 384", 36],
  ["M654 318L628 340", 36],
  ["M642 254L608 246", 36],
];

/** Draws strokes in order, as a pen would, up to `t`. */
function sketch(c: Context, strokes: readonly Stroke[], t: number, color: string, width: number) {
  const total = strokes.reduce((sum, [, length]) => sum + length, 0);
  let left = t * total;
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const [path, length] of strokes) {
    if (left <= 0) break;
    c.setLineDash([Math.min(left, length), 2000]);
    c.stroke(new Path2D(path));
    left -= length;
  }
  c.setLineDash([]);
}

/** Text and sketches made by hand, stroke by stroke. */

export const drawn: Record<string, Definition> = {
  "text-handwriting": titled(
    "Un mot manuscrit puis un petit soleil se dessinent trait par trait, comme tracés au feutre sur l’image.",
    "bridge",
    { look: [0.45, 0.4], zoom: 1.1 },
    (f) => {
      f.fx({ exposure: 0.55, defocus: 0.008 });
      sketch(f.c, word, ease(f.t, 0.04, 0.46), white, 14);
      sketch(f.c, sun, ease(f.t, 0.48, 0.9), yellow, 11);
    },
    { poster: 0.95 },
  ),
  "text-person": titled(
    "Une flèche dessinée part du prénom et pointe vers la personne. Son rôle s’affiche dessous.",
    "robot",
    { look: [0.45, 0.4] },
    (f) => {
      f.fx({ exposure: 0.8 });
      const show = out(f.t, 0.08, 0.26);
      layer(f.c, () => {
        f.c.globalAlpha = show;
        write(f.c, "Thom", 90, 120, { size: 88, align: "left" });
        f.c.globalAlpha = ease(f.t, 0.55, 0.7);
        write(f.c, "pilote", 94, 166, { size: 34, face: "text", weight: 600, align: "left" });
      });
      const arrow: readonly Stroke[] = [
        ["M212 196C226 246 262 262 306 236", 135],
        ["M276 224L310 234L292 266", 74],
      ];
      sketch(f.c, arrow, between(f.t, 0.26, 0.52), yellow, 8);
    },
  ),
  "text-paper": define(
    "Le même mot tracé à la main reste au centre. Le papier et l’épaisseur du trait changent plusieurs fois par seconde.",
    [],
    (f) => {
      const step = Math.floor(f.time * 7);
      const papers = ["#f3efe6", "#e6cdb6", "#d8dcd5", "#f7e7a8", "#cfd9e6"];
      rect(f.c, papers[step % papers.length] ?? white);
      f.c.translate(150 + 8 * noise(step), 20 + 8 * noise(step + 9));
      f.c.rotate((noise(step + 3) - 0.5) * 0.03);
      f.c.scale(1.25, 1.25);
      f.c.translate(-120, -60);
      sketch(f.c, word, 1, black, 9 + 12 * noise(step + 21));
    },
    { duration: 2.8 },
  ),
  "text-paper-screen": define(
    "Le mot écrit à la main sur du papier alterne très vite avec sa version tapée à l’écran, suivie d’un curseur.",
    [],
    (f) => {
      const step = Math.floor(f.time * 5);
      if (step % 2) {
        rect(f.c, black);
        write(f.c, "ici", 470, 318, { size: 170, face: "text", weight: 500 });
        if (step % 4 === 1) rect(f.c, yellow, 594, 180, 8, 150);
        return;
      }
      rect(f.c, "#f3efe6");
      f.c.translate(-40, -84);
      f.c.scale(1.35, 1.35);
      sketch(f.c, word, 1, black, 12);
    },
    { duration: 2.8, poster: 0.1 },
  ),
};
