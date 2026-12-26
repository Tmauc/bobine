import type { MarkRequest } from "./marks-mask";

/** Wide enough to show the sun or a shadow without processing the full image. */
const WIDTH = 480;

async function compute(request: MarkRequest, signal: AbortSignal): Promise<ImageData> {
  const worker = new Worker(new URL("./marks-worker.ts", import.meta.url), { type: "module" });
  try {
    return await new Promise<ImageData>((resolve, reject) => {
      worker.addEventListener("message", ({ data }: MessageEvent<ImageData>) => {
        resolve(data);
      });
      worker.addEventListener("error", (error) => {
        reject(new Error("Cannot compute scope marks", { cause: error }));
      });
      signal.addEventListener(
        "abort",
        () => {
          reject(new Error("Scope correction cancelled"));
        },
        { once: true },
      );
      worker.postMessage(request);
    });
  } finally {
    worker.terminate();
  }
}

/** Paint the pixels a correction talks about, measured on the picture itself. */
export async function paintMarks(
  canvas: HTMLCanvasElement,
  source: HTMLCanvasElement,
  look: MarkRequest["look"],
  mark: MarkRequest["mark"],
  signal: AbortSignal,
): Promise<boolean> {
  canvas.width = WIDTH;
  canvas.height = Math.round((WIDTH * source.height) / source.width);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return false;
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const colour = getComputedStyle(canvas).getPropertyValue("--mark").trim();
  const request = {
    image,
    look,
    mark,
    colour: [1, 3, 5].map((at) => parseInt(colour.slice(at, at + 2), 16)),
  };
  const result = await compute(request, signal).catch(async () => {
    signal.throwIfAborted();
    const { colourMarks } = await import("./marks-mask");
    return colourMarks(request);
  });
  if (signal.aborted) return false;
  context.putImageData(result, 0, 0);
  return true;
}
