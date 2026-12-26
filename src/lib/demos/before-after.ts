import { black, clip, rect, white, type Context } from "./drawing";
import { measure, write } from "./lettering";

export function tag(c: Context, text: string, x: number, y = 500, light = true) {
  const style = { size: 27, align: "left", color: black } as const;
  rect(c, light ? white : "#ababab", x, y, 24 + measure(c, text, style), 40);
  write(c, text, x + 12, y + 29, style);
}

/** The original on the left of a line, up to the right edge of the picture. */
export function halves(c: Context, before: CanvasImageSource, x: number, right = 960) {
  clip(c, 0, 0, x, 540, () => {
    c.drawImage(before, 0, 0, 960, 540);
    tag(c, "Avant", 0, 500, false);
  });
  clip(c, x, 0, right - x, 540, () => {
    tag(c, "Après", x);
  });
  rect(c, white, x - 2, 0, 4, 540);
}
