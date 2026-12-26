import { fitDensity } from "./scope-raster";
import { VECTORSCOPE_SKIN_LINE, VECTORSCOPE_TARGETS } from "./scopes";
import type { DensityPlot, ScopeFrame } from "./scopes";
import type { RGB } from "./vector";

export type ScopeCanvases = Partial<
  Record<"waveform" | "parade" | "vectorscope" | "histogram", HTMLCanvasElement>
>;

const trace: RGB = [237, 237, 237];
const red: RGB = [255, 115, 115];
const green: RGB = [110, 220, 125];
const blue: RGB = [125, 163, 255];

function peak(counts: Uint32Array): number {
  let maximum = 0;
  for (const count of counts) maximum = Math.max(maximum, count);
  return maximum;
}

function clear(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = "#0d0d0d";
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}

function histogram(ctx: CanvasRenderingContext2D, frame: ScopeFrame): void {
  clear(ctx);
  const { width, height } = ctx.canvas;
  const maximum = Math.max(1, ...frame.histogram.map(peak));
  const colors = [trace, red, green, blue];
  frame.histogram.forEach((bins, channel) => {
    ctx.strokeStyle = `rgb(${(colors[channel] ?? trace).join(",")})`;
    ctx.beginPath();
    ctx.moveTo(0, height - 1);
    bins.forEach((count, i) => {
      ctx.lineTo((i / (bins.length - 1)) * (width - 1), (1 - count / maximum) * (height - 1));
    });
    ctx.stroke();
  });
}

function vectorGuides(
  ctx: CanvasRenderingContext2D,
  size: number,
  left: number,
  top: number,
): void {
  const x = (value: number) => left + value * size;
  const y = (value: number) => top + (1 - value) * size;
  const middle = x(0.5);
  ctx.strokeStyle = "#838383";
  ctx.beginPath();
  ctx.arc(middle, y(0.5), size * 0.48, 0, Math.PI * 2);
  const { start, end } = VECTORSCOPE_SKIN_LINE;
  ctx.moveTo(x(start.x), y(start.y));
  ctx.lineTo(x(end.x), y(end.y));
  ctx.stroke();
  for (const target of VECTORSCOPE_TARGETS) {
    const radius = Math.max(2, size * 0.015);
    ctx.strokeStyle = `rgb(${target.rgb.map((v) => v * 255).join(",")})`;
    ctx.strokeRect(x(target.x) - radius, y(target.y) - radius, radius * 2, radius * 2);
  }
}

/** Paint optional, caller-sized 2D scope canvases from a renderer's scope callback. */
export function createScopePainter(canvases: ScopeCanvases): (frame: ScopeFrame) => void {
  const waveform = canvases.waveform?.getContext("2d");
  const parade = canvases.parade?.getContext("2d");
  const vector = canvases.vectorscope?.getContext("2d");
  const hist = canvases.histogram?.getContext("2d");
  const owner = (waveform ?? parade ?? vector ?? hist)?.canvas.ownerDocument;
  const scratch = owner?.createElement("canvas").getContext("2d");
  let image: ImageData | undefined;

  function draw(
    ctx: CanvasRenderingContext2D,
    plot: DensityPlot,
    color: RGB,
    x: number,
    y: number,
    width: number,
    height: number,
  ) {
    if (!scratch) return;
    const { width: binsX, height: binsY, counts } = fitDensity(plot, width, height);
    if (image?.width !== binsX || image.height !== binsY) {
      scratch.canvas.width = binsX;
      scratch.canvas.height = binsY;
      image = scratch.createImageData(binsX, binsY);
    }
    const data = image;
    data.data.fill(0);
    const scale = 255 / Math.log1p(Math.max(1, peak(counts)));
    counts.forEach((count, index) => {
      if (count === 0) return;
      const row = binsY - 1 - Math.floor(index / binsX);
      const pixel = (row * binsX + (index % binsX)) * 4;
      data.data.set(color, pixel);
      data.data[pixel + 3] = 45 + Math.log1p(count) * scale * 0.82;
    });
    scratch.putImageData(data, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(scratch.canvas, x, y, width, height);
  }

  return (frame) => {
    if (waveform) {
      clear(waveform);
      draw(waveform, frame.waveform, trace, 0, 0, waveform.canvas.width, waveform.canvas.height);
    }
    if (parade) {
      clear(parade);
      const panelWidth = parade.canvas.width / 3;
      draw(parade, frame.parade[0], red, 0, 0, panelWidth, parade.canvas.height);
      draw(parade, frame.parade[1], green, panelWidth, 0, panelWidth, parade.canvas.height);
      draw(parade, frame.parade[2], blue, 2 * panelWidth, 0, panelWidth, parade.canvas.height);
    }
    if (vector) {
      clear(vector);
      const size = Math.min(vector.canvas.width, vector.canvas.height);
      const left = (vector.canvas.width - size) / 2;
      const top = (vector.canvas.height - size) / 2;
      draw(vector, frame.vectorscope, trace, left, top, size, size);
      vectorGuides(vector, size, left, top);
    }
    if (hist) histogram(hist, frame);
  };
}
