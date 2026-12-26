import { createGradeRenderer, type GradeRenderer, type Look } from "../grade";

export interface Darkroom {
  develop(image: HTMLImageElement, look: Look): void;
}

/** One hidden WebGL canvas grades every still in turn and prints a 2D copy over the original. */
export function openDarkroom(): Darkroom {
  const bench = document.createElement("canvas");
  bench.className = "darkroom";
  bench.setAttribute("aria-hidden", "true");
  document.body.append(bench);

  const queue = new Map<HTMLImageElement, Look>();
  let busy = false;
  let current: HTMLImageElement | undefined;
  let renderer: GradeRenderer | undefined;

  function print(): void {
    if (!current || !bench.width) return;
    const image = current;
    current = undefined;
    busy = false;
    const frame = image.closest(".still");
    let copy = frame?.querySelector<HTMLCanvasElement>("canvas.graded");
    if (frame && !copy) {
      copy = document.createElement("canvas");
      copy.className = "graded";
      copy.setAttribute("aria-hidden", "true");
      frame.append(copy);
    }
    if (copy) {
      copy.width = bench.width;
      copy.height = bench.height;
      copy.getContext("2d")?.drawImage(bench, 0, 0);
    }
    next();
  }

  async function load(image: HTMLImageElement, look: Look): Promise<void> {
    await image.decode();
    // A plain image reports its real pixel size, srcset candidates do not.
    const plate = new Image();
    plate.src = image.currentSrc;
    await plate.decode();
    const ratio = Math.min(window.devicePixelRatio, 2);
    bench.style.width = `${plate.naturalWidth / ratio}px`;
    bench.style.height = `${plate.naturalHeight / ratio}px`;
    renderer ??= createGradeRenderer(bench, { onScopes: print });
    current = image;
    renderer.setLook(look);
    renderer.setSource(plate);
  }

  function next(): void {
    const [entry] = queue;
    if (busy || !entry) return;
    busy = true;
    queue.delete(entry[0]);
    load(...entry).catch(() => {
      busy = false;
      next();
    });
  }

  return {
    develop(image, look) {
      queue.set(image, look);
      next();
    },
  };
}
