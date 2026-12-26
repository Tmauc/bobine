import { colourMarks, type MarkRequest } from "./marks-mask";

globalThis.addEventListener("message", ({ data }: MessageEvent<MarkRequest>) => {
  const image = colourMarks(data);
  globalThis.postMessage(image, { transfer: [image.data.buffer] });
});
