const frameInterval = 1000 / 30;

/** Coalesce explicit invalidations, with no pending frame after painting. */
export function createFrameRequest(win: Window, draw: () => void) {
  let frame: number | undefined;
  let lastFrame = -Infinity;

  function schedule(): void {
    if (frame !== undefined) return;
    frame = win.requestAnimationFrame((time) => {
      frame = undefined;
      if (time - lastFrame < frameInterval - 1) {
        schedule();
        return;
      }
      lastFrame = time;
      draw();
    });
  }

  return {
    schedule,
    cancel() {
      if (frame !== undefined) win.cancelAnimationFrame(frame);
      frame = undefined;
    },
  };
}
