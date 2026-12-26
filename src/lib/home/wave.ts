import { createGradeTransform, type Look } from "../grade";
import { PLATE_INPUT } from "./plate";

const MAX_COLUMNS = 640;
/** Coarser than the 8-bit codes, so a stretched signal leaves no empty lines. */
const ROWS = 84;
const SAMPLE_ROWS = 200;
const rowForByte = Uint8Array.from(
  { length: 256 },
  (_, value) => ROWS - 1 - Math.round((value / 255) * (ROWS - 1)),
);
const densityOpacity = Uint8ClampedArray.from({ length: SAMPLE_ROWS + 1 }, (_, count) =>
  count ? 28 + 40 * Math.log2(1 + count) : 0,
);

/** Shrink a picture, by default to at most one column per screen pixel. */
export function samplePicture(
  picture: HTMLImageElement,
  screen: number,
  rows = SAMPLE_ROWS,
): ImageData {
  const columns = Math.min(MAX_COLUMNS, screen);
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas is unavailable");
  context.drawImage(picture, 0, 0, columns, rows);
  return context.getImageData(0, 0, columns, rows);
}

export function gradePixels({ data: pixels, width, height }: ImageData, look: Look): ImageData {
  const transform = createGradeTransform(look, PLATE_INPUT);
  const graded = new Uint8ClampedArray(pixels.length);
  for (let i = 0; i < pixels.length; i += 4) {
    const rgb = [pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0] as const;
    const [r, g, b] = transform([rgb[0] / 255, rgb[1] / 255, rgb[2] / 255]);
    graded.set([r * 255, g * 255, b * 255, 255], i);
  }
  return new ImageData(graded, width, height);
}

/** RGB waveform, one column per picture column, so it lines up with the frame above it. */
export function paintWave(canvas: HTMLCanvasElement, sample: ImageData): void {
  const columns = sample.width;
  canvas.width = columns;
  canvas.height = ROWS;
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(columns, ROWS);
  const { data } = image;
  const pixels = sample.data;
  const counts = new Uint16Array(columns * ROWS * 3);
  const stride = columns * 3;
  for (let y = 0, i = 0; y < sample.height; y++) {
    for (let x = 0; x < stride; x += 3, i += 4) {
      for (let channel = 0; channel < 3; channel++) {
        const row = rowForByte[pixels[i + channel] ?? 0] ?? 0;
        const at = row * stride + x + channel;
        counts[at] = (counts[at] ?? 0) + 1;
      }
    }
  }
  for (let i = 0, pixel = 0; i < counts.length; i += 3, pixel += 4) {
    for (let channel = 0; channel < 3; channel++) {
      const count = counts[i + channel] ?? 0;
      if (!count) continue;
      data[pixel + channel] = 255;
      data[pixel + 3] = Math.max(data[pixel + 3] ?? 0, densityOpacity[count] ?? 255);
    }
  }
  context.putImageData(image, 0, 0);
}
