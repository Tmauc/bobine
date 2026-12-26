export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
type Draw = (box: Box) => string;

const rect = ({ x, y, w, h }: Box) =>
  `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${h.toFixed(1)}h${(-w).toFixed(1)}z`;
const disc = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0z`;
/** Bars given as fractions of the box: left, top, width, height. */
const parts = (box: Box, list: number[][]) =>
  list
    .map(([l = 0, t = 0, w = 0, h = 0]) =>
      rect({ x: box.x + l * box.w, y: box.y + t * box.h, w: w * box.w, h: h * box.h }),
    )
    .join("");
const columns = (box: Box, heights: number[]) =>
  parts(
    box,
    heights.map((height, i) => [i / heights.length, 1 - height, 0.6 / heights.length, height]),
  );

/** Our own signs for what a zone holds. They suggest a content, they never copy the software. */
const sketches: Record<string, Draw> = {
  frame({ x, y, w, h }) {
    const width = Math.min(w, (h * 16) / 9);
    return rect({ x: x + (w - width) / 2, y, w: width, h });
  },
  grid(box) {
    const across = Math.max(2, Math.floor(box.w / 84));
    const down = Math.max(1, Math.floor(box.h / 56));
    const cells = Array.from({ length: across * down }, (_, i) => [
      (i % across) / across,
      Math.floor(i / across) / down,
      0.86 / across,
      0.76 / down,
    ]);
    return parts(box, cells);
  },
  list: (box) => {
    const count = Math.max(2, Math.floor(box.h / 26));
    const widths = [0.9, 0.6, 0.75, 0.5];
    return parts(
      box,
      Array.from({ length: count }, (_, i) => [0, i / count, widths[i % 4] ?? 1, 0.45 / count]),
    );
  },
  clips: (box) =>
    parts(box, [
      [0.3, 0, 0.18, 0.26],
      [0.6, 0, 0.12, 0.26],
      [0, 0.35, 0.24, 0.26],
      [0.25, 0.35, 0.33, 0.26],
      [0.59, 0.35, 0.36, 0.26],
      [0, 0.7, 0.58, 0.26],
      [0.59, 0.7, 0.36, 0.26],
    ]),
  nodes: (box) =>
    parts(box, [
      [0, 0.3, 0.2, 0.4],
      [0.2, 0.47, 0.2, 0.06],
      [0.4, 0.3, 0.2, 0.4],
      [0.6, 0.47, 0.2, 0.06],
      [0.8, 0.3, 0.2, 0.4],
    ]),
  wheels({ x, y, w, h }) {
    const r = Math.min(h / 2, w / 9);
    return [0, 1, 2, 3].map((i) => disc(x + r + (i * (w - 2 * r)) / 3, y + h / 2, r)).join("");
  },
  curve({ x, y, w, h }) {
    return `M${x} ${y + h}C${x + w * 0.45} ${y + h} ${x + w * 0.55} ${y} ${x + w} ${y}v${h}z`;
  },
  wave: (box) => columns(box, [0.3, 0.5, 0.9, 0.7, 0.4, 0.6, 1, 0.8, 0.5, 0.7, 0.35, 0.2]),
  faders: (box) =>
    columns(box, box.w > 300 ? [0.5, 0.8, 0.6, 0.9, 0.3, 0.7, 0.4, 0.6] : [0.6, 0.9, 0.4]),
};

/** Path of the sketch, or nothing when the label leaves too little room. */
export function sketch(kind: string | undefined, box: Box): string {
  if (!kind || box.h < 30) return "";
  const draw = sketches[kind];
  if (!draw) throw Error("Unknown sketch: " + kind);
  return draw(box);
}
