import { loadDemo } from "../../src/lib/demos/load";
import { allDemos } from "../../src/lib/demos/catalog";
import { shots } from "../../src/lib/demos/media";
import { createFlashCounter } from "./flashes";

/** Runs in the browser. Demos paint on every screen refresh, 60 times per second. */
const rate = 60;
/**
 * A cell covers 60 pixels of a player 960 wide, about 2 degrees. Smaller ones count every railing
 * and leaf of a tracking shot as a flash. Real flashes score the same whatever the size.
 */
const columns = 16;
const rows = 9;
/** Pixels averaged in a cell, on each side. */
const block = 6;
/** WCAG: 10 degrees are 341 by 256 pixels on a 1024 by 768 screen, where a player is 960 wide at most. */
const field = [6, 4] as const;

const linear = Array.from({ length: 256 }, (_, i) =>
  i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4,
);

function cellsOf({ data, width }: ImageData) {
  const cells = new Float32Array(columns * rows * 3);
  for (let i = 0; i < data.length; i += 4) {
    const x = Math.floor(((i / 4) % width) / block);
    const y = Math.floor(i / 4 / width / block);
    const cell = (y * columns + x) * 3;
    for (let channel = 0; channel < 3; channel++)
      cells[cell + channel] =
        (cells[cell + channel] ?? 0) + (linear[data[i + channel] ?? 0] ?? 0) / block ** 2;
  }
  return cells;
}

/** Demos of one tab. Decoding clips is slow, so two tabs share those demos, sorted by clip. */
export async function shareOf(tab: number, tabs: number) {
  const demos = Object.entries(await allDemos()).map(([id, { sources }]) => ({
    id,
    clips: sources.filter((name) => typeof shots[name] !== "string").join(),
  }));
  const moving = demos.filter(({ clips }) => clips).sort((a, b) => a.clips.localeCompare(b.clips));
  const still = demos.filter(({ clips }) => !clips);
  const half = Math.ceil(moving.length / 2);
  const share =
    tab < 2
      ? moving.slice(tab * half, (tab + 1) * half)
      : still.filter((_, i) => i % (tabs - 2) === tab - 2);
  return share.map(({ id }) => id);
}

/** Plays a demo at its real speed, from its still picture and back to it. */
export async function measureDemo(id: string) {
  const demo = await loadDemo(id);
  const canvas = document.createElement("canvas");
  canvas.width = columns * block;
  canvas.height = rows * block;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas 2D is unavailable");
  const counter = createFlashCounter({ columns, rows, rate, field });
  const frames = Math.round(demo.duration * rate);
  const positions = Array.from({ length: frames + 1 }, (_, i) => i / frames);
  for (const position of [demo.poster, ...positions, demo.poster]) {
    demo.draw(context, position);
    counter.add(cellsOf(context.getImageData(0, 0, canvas.width, canvas.height)));
  }
  return { id, ...counter.result };
}
