import type { DensityPlot } from "./scopes";

/** Sum source bins into display pixels so a sparse signal survives downscaling. */
export function fitDensity(plot: DensityPlot, width: number, height: number): DensityPlot {
  const columns = Math.max(1, Math.min(plot.width, Math.floor(width)));
  const rows = Math.max(1, Math.min(plot.height, Math.floor(height)));
  if (columns === plot.width && rows === plot.height) return plot;

  const counts = new Uint32Array(columns * rows);
  plot.counts.forEach((count, from) => {
    if (count === 0) return;
    const x = Math.floor(((from % plot.width) * columns) / plot.width);
    const y = Math.floor((Math.floor(from / plot.width) * rows) / plot.height);
    const to = y * columns + x;
    counts[to] = (counts[to] ?? 0) + count;
  });
  return { width: columns, height: rows, counts };
}
