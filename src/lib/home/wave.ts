import { createGradeTransform, type Look } from "../grade";
import { PLATE_INPUT } from "./plate";

const COLUMNS = 640;
/** Coarser than the 8-bit codes, so a stretched signal leaves no empty lines. */
const ROWS = 84;
const SAMPLE_ROWS = 200;

type Pixels = Uint8ClampedArray;

export function samplePlate(plate: HTMLImageElement): Pixels | undefined {
  const canvas = document.createElement("canvas");
  canvas.width = COLUMNS;
  canvas.height = SAMPLE_ROWS;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context?.drawImage(plate, 0, 0, COLUMNS, SAMPLE_ROWS);
  return context?.getImageData(0, 0, COLUMNS, SAMPLE_ROWS).data;
}

export function gradePixels(pixels: Pixels, look: Look): Pixels {
  const transform = createGradeTransform(look, PLATE_INPUT);
  const graded = new Uint8ClampedArray(pixels.length);
  for (let i = 0; i < pixels.length; i += 4) {
    const rgb = [pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0] as const;
    const [r, g, b] = transform([rgb[0] / 255, rgb[1] / 255, rgb[2] / 255]);
    graded.set([r * 255, g * 255, b * 255, 255], i);
  }
  return graded;
}

/** RGB waveform, one column per picture column, so it lines up with the frame above it. */
export function paintWave(canvas: HTMLCanvasElement, pixels: Pixels): void {
  canvas.width = COLUMNS;
  canvas.height = ROWS;
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(COLUMNS, ROWS);
  const { data } = image;
  data.fill(0);
  const counts = new Uint16Array(COLUMNS * ROWS * 3);
  pixels.forEach((value, i) => {
    const channel = i & 3;
    if (channel === 3) return;
    const row = ROWS - 1 - Math.round((value / 255) * (ROWS - 1));
    const at = (row * COLUMNS + ((i >> 2) % COLUMNS)) * 3 + channel;
    counts[at] = (counts[at] ?? 0) + 1;
  });
  counts.forEach((count, i) => {
    const pixel = Math.floor(i / 3) * 4;
    if (!count) return;
    const level = Math.min(255, 28 + 40 * Math.log2(1 + count));
    data[pixel + (i % 3)] = 255;
    data[pixel + 3] = Math.max(data[pixel + 3] ?? 0, level);
  });
  context.putImageData(image, 0, 0);
}
