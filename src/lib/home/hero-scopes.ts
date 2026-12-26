import { analyzeScopes, createScopePainter, type Look } from "../grade";
import { composeLook, isNeutral, onSiteLook } from "../look/state";
import { PLATE_LOOK } from "./plate";
import { gradePixels, paintWave, samplePicture } from "./wave";

const SCOPE_COLUMNS = 200;
const SCOPE_ROWS = 84;

/** What the vectorscope reads: log pixels left of the cut, graded pixels right of it. */
function splice(before: ImageData, after: ImageData, split: number): Uint8ClampedArray {
  const { width, height } = before;
  const mixed = after.data.slice();
  const columns = Math.round(Math.min(1, Math.max(0, split)) * width);
  for (let row = 0; row < height; row++) {
    const start = row * width * 4;
    mixed.set(before.data.subarray(start, start + columns * 4), start);
  }
  return mixed;
}

function find<Type extends HTMLElement>(
  root: HTMLElement,
  selector: string,
  type: new () => Type,
): Type {
  const found = root.querySelector(selector);
  if (!(found instanceof type)) throw new Error("Missing hero element: " + selector);
  return found;
}

/**
 * Scopes read the two pictures already on screen. The WebGL grade loads only for a visitor who has
 * a look of their own, since the graded picture was made with the same engine and settings.
 * Resolves with the function to call when the cut moves.
 */
export async function mountScopes(root: HTMLElement): Promise<(cut: number) => void> {
  const before = find(root, "img.hero-before", HTMLImageElement);
  const after = find(root, "img.hero-after", HTMLImageElement);
  const stage = find(root, ".hero-stage", HTMLElement);
  const vectorscope = find(root, ".hero-vector", HTMLCanvasElement);
  const logWave = find(root, ".hero-wave canvas:first-child", HTMLCanvasElement);
  const gradedWave = find(root, ".hero-wave canvas:last-child", HTMLCanvasElement);
  await Promise.all([before.decode(), after.decode()]);

  const paint = createScopePainter({ vectorscope });
  const log = samplePicture(before, root.clientWidth);
  const small = samplePicture(before, SCOPE_COLUMNS, SCOPE_ROWS);
  const graded = {
    wave: samplePicture(after, root.clientWidth),
    small: samplePicture(after, SCOPE_COLUMNS, SCOPE_ROWS),
  };
  const finished = { ...graded };
  let split = 0;
  let frame = 0;
  let pending = 0;
  let live: { setLook(look: Look): void; setSplit(split: number): void } | undefined;

  function scope(): void {
    frame = 0;
    if (vectorscope.clientWidth)
      paint(analyzeScopes(splice(small, graded.small, split), SCOPE_COLUMNS, SCOPE_ROWS));
  }
  function redraw(): void {
    paintWave(gradedWave, graded.wave);
    scope();
  }

  let worn = false;
  async function follow(look: Look): Promise<void> {
    clearTimeout(pending);
    worn = !isNeutral(look);
    if (!worn) {
      delete root.dataset.live;
      Object.assign(graded, finished);
      redraw();
      return;
    }
    const next = composeLook(PLATE_LOOK, look);
    live ??= (await import("./hero-live")).mountLive(root, before, () => worn);
    live.setLook(next);
    live.setSplit(split);
    pending = window.setTimeout(() => {
      graded.wave = gradePixels(log, next);
      graded.small = gradePixels(small, next);
      redraw();
    }, 60);
  }

  paintWave(logWave, log);
  onSiteLook((look) => {
    void follow(look);
  });
  return (cut) => {
    const box = stage.getBoundingClientRect();
    split = (cut * root.clientWidth - box.left) / box.width;
    live?.setSplit(split);
    frame ||= requestAnimationFrame(scope);
  };
}
