import { halves, tag } from "./before-after";
import { layer, rect, white, type Area, type Context } from "./drawing";
import type { Recolor } from "./fx-cube";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import type { Curve } from "./grade-maps";
import { ease } from "./timing";

/** One picture graded under your eyes next to its scopes, then compared with its original. */

export const picture: Area = [0, 0, 640, 540];
export const above: Area = [646, 0, 314, 267];
export const below: Area = [646, 273, 314, 267];

export function curvePanel(c: Context, area: Area, curve: Curve, color = white, anchor?: number) {
  const [x, y, w, h] = area;
  const at = (value: number) => [x + 12 + (w - 24) * value, y + h - 12 - (h - 24) * value] as const;
  rect(c, "#1b1b1b", x, y, w, h);
  layer(c, () => {
    c.lineWidth = 2;
    c.strokeStyle = "#5c5c5c";
    c.beginPath();
    c.moveTo(...at(0));
    c.lineTo(...at(1));
    c.stroke();
    c.lineWidth = 5;
    c.strokeStyle = color;
    c.beginPath();
    for (let i = 0; i <= 60; i++)
      c.lineTo(at(i / 60)[0], at(Math.min(1, Math.max(0, curve(i / 60))))[1]);
    c.stroke();
    if (anchor === undefined) return;
    c.fillStyle = color;
    c.beginPath();
    c.arc(...at(anchor), 10, 0, Math.PI * 2);
    c.fill();
  });
}

interface Study {
  view?: View;
  /** Prepares the starting picture, when the free one is already too good. */
  base?: Recolor;
  grade: (t: number) => Recolor;
  /** Drawn once the picture is graded. The original is given as a sheet. */
  panel: (f: Frame, before: CanvasImageSource) => void;
  /** Name of the current step, until the comparison. */
  step: (t: number) => string;
  /** When the original comes back on the left, and where its edge stops. */
  split?: readonly [from: number, x: number];
  duration?: number;
}

export function study(
  description: string,
  shot: ShotName,
  { view, base, grade, panel, step, split = [0.66, 320], duration = 5 }: Study,
): Definition {
  return define(
    description,
    [shot],
    (f) => {
      const { c, t } = f;
      const before = f.sheet((sheet) => {
        sheet.shot(shot, { area: picture, ...view });
        if (base) sheet.recolor(base, picture);
      });
      c.drawImage(before, 0, 0, 960, 540);
      f.recolor(grade(t), picture);
      panel(f, before);
      const x = split[1] * ease(t, split[0], split[0] + 0.14);
      if (x < 1) {
        tag(c, step(t), 0);
        return;
      }
      halves(c, before, x, 640);
    },
    { duration, poster: 0.92 },
  );
}
