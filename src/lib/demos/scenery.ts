import type { Frame } from "./model";
import { black, circle, layer, rect, white, type Context } from "./drawing";

/** Dark tram seen from the side, long enough to hide the whole frame. `x` is its left end. */
export function tram(c: Context, x: number, width: number, height = 520) {
  layer(c, () => {
    c.translate(x, 0);
    c.fillStyle = black;
    c.beginPath();
    c.roundRect(0, -30, width, height, 46);
    c.fill();
    for (let left = 60; left < width - 150; left += 190) {
      c.fillStyle = "#23282c";
      c.beginPath();
      c.roundRect(left, 70, 150, 190, 12);
      c.fill();
    }
    rect(c, "#f2c22e", 0, 330, width, 16);
    for (const wheel of [130, 300, width - 300, width - 130]) circle(c, black, wheel, 490, 52);
  });
}

/** Open hand reaching for the lens, centered on 0,0. */
export function hand(c: Context, x: number, y: number, scale: number, color = "#1c1310") {
  layer(c, () => {
    c.translate(x, y);
    c.scale(scale, scale);
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineCap = "round";
    c.beginPath();
    c.roundRect(-52, -46, 104, 122, 40);
    c.fill();
    c.fillRect(-34, 50, 70, 320);
    for (const [fromX, fromY, toX, toY, width] of [
      [-36, -24, -56, -112, 29],
      [-13, -30, -18, -146, 31],
      [13, -30, 20, -141, 31],
      [37, -22, 55, -103, 27],
      [34, 44, 98, -16, 33],
    ] as const) {
      c.beginPath();
      c.moveTo(fromX, fromY);
      c.lineTo(toX, toY);
      c.lineWidth = width;
      c.stroke();
    }
  });
}

/** Camera seen from behind. The screen area is returned by `screen`. */
export const cameraScreen = [262, 128, 436, 246] as const;
export function camera(c: Context) {
  c.fillStyle = "#232323";
  c.beginPath();
  c.roundRect(170, 74, 640, 400, 34);
  c.roundRect(360, 22, 210, 80, 18);
  c.fill();
  c.fillStyle = "#3b3b3b";
  c.beginPath();
  c.roundRect(244, 110, 472, 282, 10);
  c.fill();
  circle(c, "#3b3b3b", 762, 200, 27);
  circle(c, "#3b3b3b", 762, 286, 19);
  circle(c, "#ff6a55", 762, 130, 13);
  c.fillStyle = white;
  c.fillRect(262, 414, 90, 14);
}

export function reel(c: Context, x: number, y: number, angle: number) {
  layer(c, () => {
    c.translate(x, y);
    c.rotate(angle);
    circle(c, "#17191b", 0, 0, 330);
    circle(c, "#45cbd6", 0, 0, 300);
    for (let hole = 0; hole < 5; hole++) {
      const a = (hole / 5) * Math.PI * 2;
      circle(c, "#17191b", Math.cos(a) * 180, Math.sin(a) * 180, 74);
    }
    circle(c, "#17191b", 0, 0, 46);
  });
}

/** Horizontal motion blur of a drawing, averaged over its path. */
export function smear(f: Frame, distance: number, paint: (c: Context) => void) {
  const drawing = f.sheet(({ c }) => {
    paint(c);
  });
  const count = distance > 2 ? 14 : 1;
  const blurred = f.sheet(({ c }) => {
    for (let i = 0; i < count; i++) {
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 1 / count;
      const shift = count === 1 ? 0 : (i / (count - 1) - 0.5) * distance;
      c.drawImage(drawing, shift, 0, 960, 540);
    }
  });
  f.c.drawImage(blurred, 0, 0, 960, 540);
}
