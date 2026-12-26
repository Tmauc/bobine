import { circle, layer, rect, type Context } from "./drawing";

function shape(c: Context, color: string, path: string) {
  c.fillStyle = color;
  c.fill(new Path2D(path));
}

export function coast(c: Context, scene: number, t: number, flip = scene % 2 === 1) {
  const [sky, far, sea, island, sun] =
    [
      ["#ff976a", "#d44c44", "#ffca72", "#532938", "#fff1b1"],
      ["#69cacf", "#40859b", "#c5e8d2", "#1d414d", "#fff7da"],
      ["#273458", "#1c2241", "#56568b", "#101329", "#f9cfa2"],
      ["#edc58b", "#c0815d", "#df9770", "#5a3540", "#fff7d4"],
    ][scene % 4] ?? [];
  if (!sky || !far || !sea || !island || !sun) return;
  rect(c, sky);
  circle(c, sun, flip ? 282 : 668, 193, 113);
  shape(c, far, "M0 233Q92 231 127 195T229 168L283 225L352 228L389 269Q510 274 563 312L0 314Z");
  rect(c, sea, 0, 311, 960, 230);
  for (let i = 0; i < 17; i++) {
    const x = (flip ? 282 : 668) + 28 * Math.sin(i * 22 + t * 5);
    rect(c, sun, x - 54, 318 + i * 13, 110 + 50 * Math.cos(i * 13 + t * 4), 5);
  }
  layer(c, () => {
    if (flip) {
      c.translate(960, 0);
      c.scale(-1, 1);
    }
    shape(c, island, "M960 144L842 183L790 244L776 260L730 266L701 307L621 326L960 326Z");
    rect(c, island, 822, 107, 27, 105);
    rect(c, sun, 825, 112, 21, 19);
    rect(c, island, 815, 131, 41, 7);
    shape(c, island, "M814 109L835 90L857 109Z");
    shape(c, island, "M0 246L102 283L122 320L206 342L250 382L395 409L0 410Z");
    shape(c, "#111823", "M0 331L154 406L209 477L296 491L437 540H0Z");
  });
}

export function boat(c: Context, t: number, color = "#f34839", scale = 1) {
  layer(c, () => {
    c.translate(150 + t * 660, 413 + 5 * Math.sin(t * 12));
    c.scale(scale, scale);
    c.rotate(0.034 * Math.cos(t * 13));
    shape(c, "#fff8df", "M-32 19L-164 23L-85 15Z");
    shape(c, "#121c2c", "M-86 0L97 -6L70 16L-68 16Z");
    rect(c, "#121c2c", 7, -173, 5, 174);
    shape(c, color, "M3 -162Q-53 -112 -64 -10L3 -11Z");
    shape(c, "#fff8df", "M16 -140L16 -11L83 -16Z");
    shape(c, "#121c2c", "M8 -176L-28 -170L8 -163Z");
  });
}
