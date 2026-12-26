import { circle, cyan, green, layer, red, white, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { ease, out, snap, track, wobble } from "./timing";

/** Drawings laid over a shot. */

export const marks: Record<string, Definition> = {
  "image-annotation": define(
    "Le plan se fige. Un cercle puis une flèche se dessinent à main levée autour de la tête d’une carpe.",
    ["koi"],
    (f) => {
      const freeze = 0.34;
      f.shot("koi", { at: 1.2 + Math.min(f.t, freeze) * 3.6, zoom: 1.12, look: [0.5, 0.45] });
      if (f.t < freeze) return;
      f.fx({ saturation: 0.35, exposure: 0.8 });
      const { c } = f;
      c.strokeStyle = yellow;
      c.lineWidth = 9;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      const turn = ease(f.t, 0.4, 0.66) * 6.9;
      for (let a = 0; a <= turn; a += 0.08) {
        const r = 1 + 0.05 * wobble(a * 1.4);
        c.lineTo(404 + Math.cos(a - 1) * 92 * r, 134 + Math.sin(a - 1) * 78 * r);
      }
      c.stroke();
      const line = out(f.t, 0.68, 0.82);
      if (line <= 0) return;
      c.beginPath();
      c.moveTo(690, 62);
      c.quadraticCurveTo(620, 40, 690 - 158 * line, 62 + 46 * line);
      if (line === 1)
        for (const [x, y] of [
          [548, 78],
          [532, 108],
          [566, 114],
        ] as const)
          c.lineTo(x, y);
      c.stroke();
      if (f.t > 0.8) write(c, "Regarde ici", 706, 74, { size: 38, align: "left", color: yellow });
    },
    { duration: 3.8, poster: 0.95 },
  ),
  "image-autofocus": define(
    "Un carré vert cherche la tête du faon, s’y verrouille et la suit. L’image devient nette au même instant.",
    ["fawnLive"],
    (f) => {
      f.shot("fawnLive", { at: f.time * 0.8 });
      const lock = out(f.t, 0.3, 0.42);
      if (lock < 1) f.fx({ defocus: 0.035 * (1 - lock) });
      const { c } = f;
      const x = 526 + 14 * ease(f.t, 0.4, 0.95) + 50 * (1 - lock);
      const size = 190 + 90 * (1 - lock);
      if (f.t < 0.1 || (lock === 1 && f.t < 0.52 && Math.floor(f.t * 50) % 2)) return;
      c.strokeStyle = lock === 1 ? green : white;
      c.lineWidth = 5;
      c.strokeRect(x - size / 2, 150 - size / 2 + 40 * (1 - lock), size, size);
    },
    { duration: 3, poster: 0.65 },
  ),
  "image-switch": define(
    "Un interrupteur glisse vers la droite. À l’instant où il bascule, l’image grise devient étalonnée.",
    ["pagodaLog", "pagoda"],
    (f) => {
      const on = snap(f.t, 0.36, 0.5);
      f.shot(on < 0.5 ? "pagodaLog" : "pagoda", { zoom: 1.04, look: [0.41, 0.5] });
      const { c } = f;
      c.fillStyle = on < 0.5 ? "#555555" : cyan;
      c.beginPath();
      c.roundRect(350, 385, 260, 116, 58);
      c.fill();
      c.fillStyle = white;
      c.beginPath();
      c.arc(408 + 144 * on, 443, 47, 0, Math.PI * 2);
      c.fill();
    },
    { duration: 3, poster: 0.62 },
  ),
  "image-rec": define(
    "Un point rouge clignote à côté du mot REC en haut du cadre. Des coins blancs dessinent un viseur et le compteur avance.",
    ["train"],
    (f) => {
      f.shot("train", { at: f.time });
      const { c } = f;
      layer(c, () => {
        c.strokeStyle = white;
        c.lineWidth = 4;
        for (const [x, y, dx, dy] of [
          [46, 40, 1, 1],
          [914, 40, -1, 1],
          [46, 500, 1, -1],
          [914, 500, -1, -1],
        ] as const) {
          c.beginPath();
          c.moveTo(x + 54 * dx, y);
          c.lineTo(x, y);
          c.lineTo(x, y + 54 * dy);
          c.stroke();
        }
      });
      if (f.time % 1 < 0.6) circle(c, red, 84, 84, 13);
      const style = { size: 32, face: "text", weight: 700, align: "left" } as const;
      write(c, "REC", 108, 95, style);
      const frames = Math.floor(f.time * 24);
      const pad = (value: number) => String(value).padStart(2, "0");
      const code = `00:00:${pad(Math.floor(frames / 24))}:${pad(frames % 24)}`;
      write(c, code, 876, 95, { ...style, align: "right" });
    },
    { duration: 3 },
  ),
  "image-mosaic": define(
    "Un carré de gros pixels cache la tête d’une carpe et la suit pendant qu’elle nage.",
    ["koi"],
    (f) => {
      f.shot("koi", { at: 2 + f.time * 0.3, zoom: 1.5, look: [0.5, 0.33] });
      const size = 192;
      const [centerX, centerY] = track(f.t, [
        [0, 135, 165],
        [0.15, 185, 180],
        [0.5, 305, 210],
        [0.85, 462, 262],
        [1, 530, 286],
      ]);
      const x = centerX - size / 2;
      const y = centerY - size / 2;
      const cell = 24;
      const small = f.sheet(({ c }) => {
        c.drawImage(f.c.canvas, x, y, size, size, 0, 0, size / cell, size / cell);
      });
      layer(f.c, () => {
        f.c.imageSmoothingEnabled = false;
        const ratio = f.c.canvas.width / 960;
        const span = (size / cell) * ratio;
        f.c.drawImage(small, 0, 0, span, span, x, y, size, size);
      });
    },
    { duration: 3.4, poster: 0.5 },
  ),
};
