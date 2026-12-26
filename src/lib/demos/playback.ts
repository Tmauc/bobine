import { unit } from "./drawing";

export const frameRate = 24;

/** Nearest film frame, as a position from 0 to 1. */
export function frameAt(t: number, duration: number) {
  const total = Math.max(1, Math.round(duration * frameRate));
  return Math.round(unit(t) * total) / total;
}

/** Clock of a demo. It only runs while the canvas is on screen and paints only when asked to. */
export function createPlayback(paint: (position: number) => void) {
  let position = 0;
  let duration = 4;
  let request = 0;
  let last: number | undefined;
  let active = false;
  let visible = false;

  function stop() {
    cancelAnimationFrame(request);
    request = 0;
    last = undefined;
  }
  function tick(now: number) {
    request = 0;
    position = unit(position + (now - (last ?? now)) / (duration * 1000));
    last = now;
    if (position === 1) {
      active = false;
      last = undefined;
    }
    paint(position);
    resume();
  }
  function resume() {
    if (active && visible && !request) request = requestAnimationFrame(tick);
  }
  function pause() {
    const running = active;
    active = false;
    stop();
    // Off screen too: the page must know that it stopped.
    if (running) paint(position);
  }
  function seek(t: number) {
    active = false;
    stop();
    position = unit(t);
    if (visible) paint(position);
  }
  return {
    pause,
    seek,
    play() {
      if (position === 1) position = 0;
      active = true;
      resume();
    },
    step(frames = 1) {
      seek(frameAt(position + Math.trunc(frames) / (frameRate * duration), duration));
    },
    show(on: boolean) {
      if (on === visible) return;
      visible = on;
      if (!on) {
        stop();
        return;
      }
      paint(position);
      resume();
    },
    setDuration(seconds: number) {
      duration = seconds;
    },
    get position() {
      return position;
    },
    get playing() {
      return active;
    },
  };
}
export type Playback = ReturnType<typeof createPlayback>;
