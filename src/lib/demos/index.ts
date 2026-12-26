import { playerControls, previewControls } from "./controls";
import { loadDemo, loadPosterDemo, type Demo } from "./load";
import type { Settings } from "./model";
import { createPlayback } from "./playback";

export interface MountOptions extends Settings {
  /** preview: plays on hover, focus or touch, for lists. player: click, space and arrow keys. */
  mode?: "preview" | "player";
  /** Element receiving the interactions, such as the link around the canvas. */
  target?: HTMLElement;
  onReady?: (demo: Demo) => void;
  onFrame?: (position: number, playing: boolean) => void;
  onError?: (error: unknown) => void;
}

export function mountDemo(canvas: HTMLCanvasElement, id: string, options: MountOptions = {}) {
  const abort = new AbortController();
  const { signal } = abort;
  const target = options.target ?? canvas;
  let demo: Demo | undefined;
  /** Aborted when the canvas leaves the screen. */
  let stay: AbortController | undefined;
  let visible = false;
  /** Clips take seconds to decode again: their last picture stays, a small one on the wall. */
  let usesClips = false;
  let resting = true;

  const clock = createPlayback((position) => {
    const context = canvas.getContext("2d");
    // At rest the clock waits at the start, under a picture that shows the effect.
    if (context && demo) demo.draw(context, resting ? demo.poster : position);
    options.onFrame?.(position, clock.playing);
  });
  function refresh() {
    clock.show(visible && !document.hidden && demo !== undefined);
  }
  function rest() {
    resting = true;
    clock.seek(0);
  }
  function describe({ description }: Demo) {
    const density = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.min(1280, Math.max(320, Math.round(canvas.clientWidth * density)));
    canvas.width = width;
    canvas.height = Math.round((width * 9) / 16);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", description);
  }
  async function showPoster(own: AbortController) {
    const still = await loadPosterDemo(id);
    const context = canvas.getContext("2d");
    if (!still || !context || demo || own.signal.aborted) return;
    describe(still);
    still.draw(context, still.poster);
    canvas.dataset.poster = "";
  }
  async function prepare() {
    const own = (stay = new AbortController());
    // Its own failure is silent: the demo itself reports what is missing.
    const poster = "ready" in canvas.dataset ? undefined : showPoster(own).catch(() => undefined);
    try {
      const loaded = await loadDemo(id, options, own.signal);
      if (own.signal.aborted) return;
      describe(loaded);
      canvas.dataset.ready = "";
      demo = loaded;
      usesClips = loaded.media.some((source) => typeof source !== "string");
      clock.setDuration(loaded.duration);
      refresh();
      options.onReady?.(loaded);
    } catch (error) {
      await poster;
      if (own.signal.aborted) return;
      // On a list, the poster is worth keeping when the clips cannot be read.
      if (options.mode !== "player" && "poster" in canvas.dataset) {
        console.error(`Demo ${id} keeps its poster`, error);
        return;
      }
      release();
      options.onError?.(error);
    }
  }

  function release() {
    stay?.abort();
    stay = undefined;
    demo = undefined;
    if (usesClips) return;
    canvas.width = 0;
    delete canvas.dataset.ready;
    delete canvas.dataset.poster;
  }

  /** Away from the screen, the demo gives back its memory, its own picture included when it is quick to repaint. */
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries.at(-1)?.isIntersecting ?? false;
      refresh();
      if (!visible) release();
      else if (!stay) void prepare();
    },
    { rootMargin: "200px" },
  );
  observer.observe(canvas);
  document.addEventListener("visibilitychange", refresh, { signal });
  if (target === canvas && !canvas.hasAttribute("tabindex")) canvas.tabIndex = 0;

  function wake() {
    resting = false;
  }
  const awake = {
    ...clock,
    play() {
      wake();
      clock.play();
    },
    seek(t: number) {
      wake();
      clock.seek(t);
    },
    step(frames?: number) {
      wake();
      clock.step(frames);
    },
    get position() {
      return clock.position;
    },
    get playing() {
      return clock.playing;
    },
  };
  const wire = options.mode === "player" ? playerControls : previewControls;
  wire({ target, clock: awake, rest, signal });
  return Object.assign(awake, {
    rest,
    destroy() {
      abort.abort();
      observer.disconnect();
      clock.pause();
      clock.show(false);
      release();
    },
  });
}
