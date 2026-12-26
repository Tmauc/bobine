import { tag } from "./before-after";
import { circle, layer, rect, white, type Area, type Context } from "./drawing";
import { define, type Definition } from "./model";
import { between, ease } from "./timing";

/** A drawn street: no free shot shows somebody walking past a poster. */

const poster: Area = [560, 70, 250, 250];

function street(c: Context) {
  rect(c, "#8a4b3a", 0, 0, 1060, 430);
  rect(c, "#6f3a2d", 0, 408, 1060, 22);
  rect(c, "#b9b4a8", 0, 430, 1060, 110);
  rect(c, "#8f8a7f", 0, 430, 1060, 8);
  rect(c, "#1f3a3d", 70, 60, 330, 348);
  rect(c, "#5fa3a0", 88, 78, 294, 190);
  rect(c, "#2c5557", 88, 286, 294, 122);
  rect(c, "#1f3a3d", 231, 60, 8, 348);
}

function limb(c: Context, color: string, width: number, points: readonly number[]) {
  const [x = 0, y = 0, kneeX = 0, kneeY = 0, endX = 0, endY = 0] = points;
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(kneeX, kneeY);
  c.lineTo(endX, endY);
  c.stroke();
}

function walker(c: Context, x: number, pace: number) {
  const swing = Math.sin(pace);
  layer(c, () => {
    c.translate(x, 500 - 5 * Math.abs(Math.cos(pace)));
    c.lineCap = "round";
    c.lineJoin = "round";
    const leg = (side: number, color: string) => {
      const lift = 22 * Math.max(0, Math.cos(pace) * side);
      const foot = 62 * swing * side;
      limb(c, color, 36, [0, -190, foot * 0.55 + 12, -98 - lift * 0.4, foot, -12 - lift]);
      limb(c, "#121212", 20, [foot - 4, -4 - lift, foot + 14, -4 - lift, foot + 26, -4 - lift]);
    };
    const arm = (side: number, color: string) => {
      const hand = -52 * swing * side;
      limb(c, color, 28, [0, -318, hand * 0.45 - 6, -254, hand + 12, -202]);
      circle(c, "#c98a63", hand + 14, -196, 14);
    };
    arm(-1, "#c9971c");
    leg(-1, "#1a2440");
    leg(1, "#24325a");
    c.fillStyle = "#f2c22e";
    c.beginPath();
    c.roundRect(-44, -350, 88, 184, 34);
    c.fill();
    rect(c, "#c98a63", -13, -378, 28, 38);
    circle(c, "#c98a63", 4, -404, 38);
    c.fillStyle = "#2a1712";
    c.beginPath();
    c.arc(-2, -412, 40, Math.PI * 0.75, Math.PI * 1.95);
    c.fill();
    arm(1, "#dcae22");
  });
}

export const passer: Record<string, Definition> = {
  "image-passer": define(
    "Une rue dessinée, avec une affiche floutée au mur. Au premier passage, le flou est posé par-dessus tout et avale le passant. Au second, le passant repasse devant le flou : il reste net et l’affiche reste cachée.",
    ["portrait"],
    (f) => {
      const { c, t } = f;
      const fixed = t >= 0.5;
      const go = between(t, fixed ? 0.54 : 0.04, fixed ? 1 : 0.5);
      // The camera follows a little: the blurred area is tracked on the poster.
      const pan = -70 * ease(go, 0, 1);
      const [x, y, w, h] = poster;
      layer(c, () => {
        c.translate(pan, 0);
        street(c);
        rect(c, white, x - 14, y - 14, w + 28, h + 28);
      });
      f.shot("portrait", { area: [x + pan, y, w, h], look: [0.5, 0.4] });
      const hide = () => {
        f.fx({ defocus: 0.055 }, [x + pan - 14, y - 14, w + 28, h + 28]);
      };
      const pass = () => {
        walker(c, -90 + 1140 * go, go * 17);
      };
      if (fixed) {
        hide();
        pass();
      } else {
        pass();
        hide();
      }
      tag(c, fixed ? "Passant remis devant" : "Flou par-dessus tout", 0);
    },
    { duration: 6.4, poster: 0.82 },
  ),
};
