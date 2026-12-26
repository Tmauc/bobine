import { createGradeTransform, type Look } from "../../grade";
import { MARKS } from "./exercises";

/** Wide enough to show a sun or a shadow, small enough to be computed at once. */
const WIDTH = 480;

/** Paint the pixels a correction talks about, measured on the picture itself. */
export function paintMarks(
  canvas: HTMLCanvasElement,
  source: HTMLCanvasElement,
  look: Look,
  mark: keyof typeof MARKS,
): void {
  canvas.width = WIDTH;
  canvas.height = Math.round((WIDTH * source.height) / source.width);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return;
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const { data } = image;
  const grade = createGradeTransform(look);
  const colour = getComputedStyle(canvas).getPropertyValue("--mark").trim();
  const flat = [1, 3, 5].map((at) => parseInt(colour.slice(at, at + 2), 16));
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = grade([
      (data[i] ?? 0) / 255,
      (data[i + 1] ?? 0) / 255,
      (data[i + 2] ?? 0) / 255,
    ]);
    const on = MARKS[mark]([Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]);
    data.set(on ? [...flat, 255] : [0, 0, 0, 0], i);
  }
  context.putImageData(image, 0, 0);
}
