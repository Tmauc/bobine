export type Context = CanvasRenderingContext2D;
export interface Frame {
  c: Context;
  t: number;
  strength: number;
  images: readonly HTMLImageElement[];
}
export type Painter = (frame: Frame) => void;
export const black = "#0d0d0d";
export const white = "#ededed";
export const cyan = "#45cbd6";

export function unit(value: number) {
  return Number.isNaN(value) ? 0 : Math.max(0, Math.min(1, value));
}
export function ease(t: number, start = 0, end = 1) {
  const x = unit((t - start) / (end - start));
  return x * x * (3 - 2 * x);
}
export function pulse(t: number, width = 0.26) {
  return ease(width - Math.abs(t - 0.5), 0, width);
}
export function index(t: number, count: number) {
  return Math.min(count - 1, Math.floor(unit(t) * count));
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
export function label(
  c: Context,
  text: string,
  x: number,
  y: number,
  size: number,
  color = white,
  width = 880,
) {
  c.font = `800 ${size}px Anybody, "Anybody Variable", sans-serif`;
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(text, x, y, width);
}
