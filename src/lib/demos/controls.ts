import type { Playback } from "./playback";

interface Wiring {
  target: HTMLElement;
  clock: Playback;
  rest: () => void;
  signal: AbortSignal;
}

function reducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)");
}

/** Wall of demos: hover or keyboard focus plays from the start, leaving goes back to the still. */
export function previewControls({ target, clock, rest, signal }: Wiring) {
  const motion = reducedMotion();
  const options = { signal };
  function start() {
    if (motion.matches) return;
    clock.seek(0);
    clock.play();
  }
  target.addEventListener(
    "pointerenter",
    (event) => {
      if (event.pointerType === "mouse") start();
    },
    options,
  );
  target.addEventListener(
    "pointerleave",
    (event) => {
      if (event.pointerType === "mouse") rest();
    },
    options,
  );
  target.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType === "mouse") return;
      if (clock.playing) clock.pause();
      else start();
    },
    options,
  );
  target.addEventListener(
    "focus",
    () => {
      if (target.matches(":focus-visible")) start();
    },
    options,
  );
  target.addEventListener("blur", rest, options);
  motion.addEventListener("change", rest, options);
}

/** Single demo: click or space toggles, arrows move frame by frame. */
export function playerControls({ target, clock, signal }: Wiring) {
  const toggle = () => {
    if (clock.playing) clock.pause();
    else clock.play();
  };
  const keys: Record<string, () => void> = {
    " ": toggle,
    ArrowLeft: () => {
      clock.step(-1);
    },
    ArrowRight: () => {
      clock.step(1);
    },
    Home: () => {
      clock.seek(0);
    },
    End: () => {
      clock.seek(1);
    },
  };
  target.addEventListener("click", toggle, { signal });
  target.addEventListener(
    "keydown",
    (event) => {
      if (event.target !== target || event.altKey || event.metaKey || event.ctrlKey) return;
      const action = keys[event.key];
      if (!action) return;
      event.preventDefault();
      action();
    },
    { signal },
  );
}
