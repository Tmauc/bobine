import { type Lettering, measure, write } from "./lettering";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";

/** A title over one shot. */
export function titled(
  description: string,
  shot: ShotName,
  view: View,
  paint: (f: Frame) => void,
  options: { duration?: number; poster?: number } = {},
): Definition {
  return define(
    description,
    [shot],
    (f) => {
      f.shot(shot, { at: f.time, ...view, zoom: (view.zoom ?? 1.02) + 0.05 * f.t });
      paint(f);
    },
    { duration: 3.4, poster: 0.75, ...options },
  );
}

/** Words of one centered line, each with its own look and moment. */
export function line(
  f: Frame,
  y: number,
  words: readonly (readonly [text: string, from: number, style?: Lettering])[],
  base: Lettering,
) {
  const space = (base.size ?? 60) * 0.26;
  const widths = words.map(([text, , style]) => measure(f.c, text, { ...base, ...style }));
  let x = 480 - (widths.reduce((sum, width) => sum + width, 0) + space * (words.length - 1)) / 2;
  words.forEach(([text, from, style], i) => {
    if (f.t >= from) write(f.c, text, x, y, { ...base, ...style, align: "left" });
    x += (widths[i] ?? 0) + space;
  });
}
