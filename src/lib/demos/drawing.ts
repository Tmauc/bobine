export type Context = CanvasRenderingContext2D;
export type Area = readonly [x: number, y: number, width: number, height: number];
export const full: Area = [0, 0, 960, 540];
export const black = "#0d0d0d";
export const white = "#ededed";
export const yellow = "#f2c22e";
export const magenta = "#ea6bb8";
export const cyan = "#45cbd6";
export const red = "#ff6a55";
export const green = "#6fce6b";

export function unit(value: number) {
  return Number.isNaN(value) ? 0 : Math.max(0, Math.min(1, value));
}
export function layer(c: Context, draw: () => void) {
  c.save();
  try {
    draw();
  } finally {
    c.restore();
  }
}
export function rect(c: Context, color: string, x = 0, y = 0, w = 960, h = 540) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
export function clip(c: Context, x: number, y: number, w: number, h: number, draw: () => void) {
  layer(c, () => {
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    draw();
  });
}
export function circle(c: Context, color: string, x: number, y: number, r: number) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
export function center(c: Context, zoom: number, angle = 0) {
  c.translate(480, 270);
  c.rotate(angle);
  c.scale(zoom, zoom);
  c.translate(-480, -270);
}
