import { createFrameRequest } from "./frame-request";
import { createGradeContext, createGradeSurface, resizeOutput } from "./gl-surface";
import { LOOK_PRESETS } from "./look";
import type { Look } from "./look";
import { sourceSize, watchSource } from "./media-source";
import type { GradeSource, Size } from "./media-source";
import { prepareGrade } from "./pipeline";
import type { GradeOptions } from "./pipeline";
import type { GradeRenderer, RendererOptions } from "./renderer-types";
import { clamp } from "./vector";

/** Attach to a canvas with dimensions controlled by CSS. Destroy it when the canvas is removed. */
export function createGradeRenderer(
  canvas: HTMLCanvasElement,
  options: RendererOptions = {},
): GradeRenderer {
  let config: GradeOptions = options;
  let grade = prepareGrade(options.look ?? LOOK_PRESETS.neutral, config);
  const win = canvas.ownerDocument.defaultView ?? window;
  const motion = win.matchMedia("(prefers-reduced-motion: reduce)");
  const gl = createGradeContext(canvas);
  const controller = new AbortController();
  const { signal } = controller;
  const onError = options.onError ?? ((error: unknown) => console.error(error));
  const rawBefore = options.before !== "neutral";
  const withScopes = options.onScopes !== undefined;
  let surface: ReturnType<typeof createGradeSurface> | undefined = createGradeSurface(
    gl,
    withScopes,
  );
  let stopSource: (() => void) | undefined;
  let source: GradeSource | null = null;
  let size: Size = [0, 0];
  let dirty = false;
  let reportedUploadFailure = false;
  let split = 0;

  function updateSource(): void {
    dirty = false;
    size = [0, 0];
    if (!source || !surface) return;
    const next = sourceSize(source);
    if (!next[0] || !next[1]) return;
    try {
      surface.upload(source, next);
      size = next;
      reportedUploadFailure = false;
    } catch (error) {
      if (!reportedUploadFailure && !gl.isContextLost()) onError(error);
      reportedUploadFailure = true;
    }
  }

  const frames = createFrameRequest(win, () => {
    if (!surface || gl.isContextLost()) return;
    resizeOutput(canvas, win.devicePixelRatio);
    if (dirty) updateSource();
    if (signal.aborted) return;
    const bounds = surface.draw(size, grade, split, rawBefore);
    try {
      if (surface.sampler && options.onScopes) options.onScopes(surface.sampler.read(bounds));
    } catch (error) {
      if (!gl.isContextLost()) onError(error);
    }
  });

  function schedule(): void {
    if (surface) frames.schedule();
  }

  function render(): void {
    if (signal.aborted) return;
    dirty = true;
    schedule();
  }

  function sourceError(): void {
    render();
    onError(new Error("Cannot load grade source"));
  }

  const observer = new ResizeObserver(schedule);
  observer.observe(canvas);
  win.addEventListener("resize", schedule, { signal });
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      frames.cancel();
      surface = undefined;
      options.onContextChange?.("lost");
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      try {
        surface = createGradeSurface(gl, withScopes);
        render();
      } catch (error) {
        onError(error);
        return;
      }
      options.onContextChange?.("restored");
    },
    { signal },
  );
  schedule();

  return {
    setSource(next) {
      if (signal.aborted) return;
      stopSource?.();
      source = next;
      reportedUploadFailure = false;
      stopSource = next ? watchSource(next, render, motion, sourceError) : undefined;
      render();
    },
    setLook(look, next = config) {
      if (signal.aborted) return;
      grade = prepareGrade(look, next);
      config = next;
      schedule();
    },
    setSplit(position) {
      if (signal.aborted || !Number.isFinite(position)) return;
      split = clamp(position);
      schedule();
    },
    render,
    destroy() {
      if (signal.aborted) return;
      controller.abort();
      stopSource?.();
      stopSource = undefined;
      source = null;
      observer.disconnect();
      frames.cancel();
      surface?.destroy();
      surface = undefined;
    },
  };
}
