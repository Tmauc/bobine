import { tag } from "./before-after";
import { circle, clip, layer, rect, white, yellow, type Context } from "./drawing";
import { define, type Definition, type Frame } from "./model";
import { ease, wobble } from "./timing";

/** A drawn microphone on a free still: the untouched still is the clean result. */

const onCollar = { look: [0.33, 0.8], zoom: 2.1 } as const;
const mic = { x: 480, y: 286 };

function lavalier(c: Context) {
  layer(c, () => {
    c.translate(mic.x, mic.y);
    c.strokeStyle = "#16181a";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, 24);
    c.bezierCurveTo(4, 90, -46, 130, -30, 290);
    c.stroke();
    c.fillStyle = "rgba(0,0,0,0.28)";
    c.beginPath();
    c.roundRect(-13, -30, 36, 66, 16);
    c.fill();
    c.fillStyle = "#16181a";
    c.beginPath();
    c.roundRect(-18, -36, 34, 64, 15);
    c.fill();
    rect(c, "#4b5054", -18, -4, 34, 5);
    circle(c, "#3a3f43", -6, -22, 5);
  });
}

/** The shot drifts as if hand held, and the window follows the microphone. */
function drift(f: Frame, paint: () => void) {
  layer(f.c, () => {
    f.c.translate(480 + 14 * wobble(f.time * 0.8, 1), 270 + 9 * wobble(f.time * 0.8, 2));
    f.c.scale(1.07, 1.07);
    f.c.translate(-480, -270);
    paint();
  });
}

export const cleanup: Record<string, Definition> = {
  "image-cleanup": define(
    "Un petit micro noir pend sur le col d’un tee-shirt. Une fenêtre en pointillés l’entoure et le suit. Le micro et son fil s’effacent, le tissu du col reste. Une vignette garde l’image d’avant.",
    ["thomStill"],
    (f) => {
      const { c, t } = f;
      const before = f.sheet((sheet) => {
        sheet.shot("thomStill", onCollar);
        lavalier(sheet.c);
      });
      drift(f, () => {
        c.drawImage(before, 0, 0, 960, 540);
        const wiped = 540 * ease(t, 0.42, 0.66);
        clip(c, 0, 0, 960, wiped, () => {
          f.shot("thomStill", onCollar);
        });
        if (t < 0.14 || t > 0.7) return;
        c.globalAlpha = ease(t, 0.14, 0.22) * (1 - ease(t, 0.64, 0.7));
        c.strokeStyle = yellow;
        c.lineWidth = 4;
        c.setLineDash([12, 9]);
        c.strokeRect(mic.x - 66, mic.y - 60, 104, 330);
      });
      const work = t < 0.42 ? "Fenêtre suivie" : "Object Removal";
      const done = t >= 0.7;
      tag(c, t < 0.14 ? "Avant" : done ? "Après" : work, 0);
      if (!done) return;
      layer(c, () => {
        c.globalAlpha = ease(t, 0.7, 0.78);
        rect(c, white, 645, 21, 294, 246);
        c.drawImage(
          before,
          c.canvas.width * 0.32,
          c.canvas.height * 0.34,
          c.canvas.width * 0.36,
          c.canvas.height * 0.53,
          648,
          24,
          288,
          240,
        );
        tag(c, "Avant", 648, 224, false);
      });
    },
    { duration: 5, poster: 0.9 },
  ),
};
