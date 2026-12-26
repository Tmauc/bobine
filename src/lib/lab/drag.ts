const STEPS: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
  PageUp: 5,
  PageDown: -5,
  End: Infinity,
  Home: -Infinity,
};

interface DragOptions {
  /** The element whose width stands for the full scale. */
  readonly track: HTMLElement;
  readonly grab: () => void;
  /** Distance from the grab point, as a fraction of the track. */
  readonly drag: (fraction: number) => void;
  /** Keyboard steps. Shift multiplies by five, Home and End ask for the limit. */
  readonly step: (count: number) => void;
  readonly done: () => void;
}

/** Pointer and keyboard for one handle with role="slider". */
export function mountHandle(handle: HTMLElement, options: DragOptions): void {
  let grabbed = 0;
  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    grabbed = event.clientX;
    options.grab();
  });
  handle.addEventListener("pointermove", (event) => {
    if (handle.hasPointerCapture(event.pointerId))
      options.drag((event.clientX - grabbed) / options.track.clientWidth);
  });
  handle.addEventListener("lostpointercapture", options.done);
  handle.addEventListener("keydown", (event) => {
    const step = STEPS[event.key];
    if (step === undefined) return;
    event.preventDefault();
    options.step(event.shiftKey ? step * 5 : step);
    options.done();
  });
}
