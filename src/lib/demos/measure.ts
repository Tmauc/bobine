import { createScopePainter } from "../grade/scope-painter";
import { analyzeScopes } from "../grade/scopes";
import { clip, layer, type Area, type Context } from "./drawing";
import { write } from "./lettering";

type Kind = "waveform" | "vectorscope" | "histogram";
export interface ScopeOptions {
  kind: Kind;
  /** Where the scope is drawn. */
  to: Area;
  /** Part of the frame that is measured. */
  from: Area;
  /** Measures a sheet rather than what is painted. Its transparent pixels do not count. */
  source?: CanvasImageSource;
  /** Enlarges the center, where natural colors gather, as in Resolve. */
  zoom?: number;
  label?: string;
}

const names: Record<Kind, string> = {
  waveform: "Forme d’onde",
  vectorscope: "Vectorscope",
  histogram: "Histogramme",
};

function board(width: number, height: number, willReadFrequently = false) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently });
  if (!context) throw new Error("Canvas 2D is unavailable");
  return context;
}

function start() {
  const boards = {
    waveform: board(512, 256).canvas,
    vectorscope: board(512, 512).canvas,
    histogram: board(512, 256).canvas,
  };
  const { waveform, vectorscope, histogram } = boards;
  const paint = {
    waveform: createScopePainter({ waveform }),
    vectorscope: createScopePainter({ vectorscope }),
    histogram: createScopePainter({ histogram }),
  };
  return { boards, paint, probe: board(240, 180, true) };
}
let shared: ReturnType<typeof start> | undefined;

/** The scopes of the lab, fed with the pixels of the demo itself. */
export function paintScope(c: Context, { kind, to, from, source, zoom = 1, label }: ScopeOptions) {
  shared ??= start();
  const { boards, paint, probe } = shared;
  const { width, height } = probe.canvas;
  const [x, y, w, h] = from;
  const scale = c.canvas.width / 960;
  probe.clearRect(0, 0, width, height);
  const cut = [x * scale, y * scale, w * scale, h * scale] as const;
  probe.drawImage(source ?? c.canvas, ...cut, 0, 0, width, height);
  paint[kind](analyzeScopes(probe.getImageData(0, 0, width, height).data, width, height));

  const [left, top, wide, high] = to;
  const square = kind === "vectorscope";
  const size = square ? Math.min(wide, high) * zoom : 0;
  const box = square
    ? ([left + (wide - size) / 2, top + (high - size) / 2, size, size] as const)
    : ([left, top + 34, wide, high - 34] as const);
  layer(c, () => {
    clip(c, ...to, () => {
      c.drawImage(boards[kind], ...box);
    });
  });
  const style = { size: 21, face: "text", weight: 600, align: "left", color: "#ababab" } as const;
  write(c, label ?? names[kind], left + 12, top + 25, style);
}
