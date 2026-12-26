import { findDemo } from "./catalog";
import { playerControls, previewControls } from "./controls";
import { loadFonts } from "./lettering";
import { loadFilm, releaseFilm } from "./media";
import { createDemo, type Settings } from "./model";
import { createPlayback } from "./playback";

export type Demo = ReturnType<typeof createDemo>;

/** Aborting the signal gives back the clips, loaded or not: the demo must not paint anymore. */
export async function loadDemo(
  id: string,
  settings: Settings = {},
  signal?: AbortSignal,
): Promise<Demo> {
  const definition = await findDemo(id);
  if (!definition) throw new RangeError(`Unknown demo: ${id}`);
  signal?.throwIfAborted();
  const films = definition.sources.map(async (name) => [name, await loadFilm(name)] as const);
  signal?.addEventListener("abort", () => {
    definition.sources.forEach(releaseFilm);
  });
  const [reel] = await Promise.all([Promise.all(films), loadFonts()]);
  return createDemo(definition, new Map(reel), settings);
}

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
    if (context && demo) demo.draw(context, position);
    options.onFrame?.(position, clock.playing);
  });
  function refresh() {
    clock.show(visible && !document.hidden && demo !== undefined);
  }
  function rest() {
    resting = true;
    clock.seek(demo?.poster ?? 0);
  }
  async function prepare() {
    const own = (stay = new AbortController());
    try {
      const loaded = await loadDemo(id, options, own.signal);
      if (own.signal.aborted) return;
      const density = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.min(1280, Math.max(320, Math.round(canvas.clientWidth * density)));
      canvas.width = width;
      canvas.height = Math.round((width * 9) / 16);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", loaded.description);
      canvas.dataset.ready = "";
      demo = loaded;
      usesClips = loaded.media.some((source) => typeof source !== "string");
      clock.setDuration(loaded.duration);
      if (resting) clock.seek(loaded.poster);
      refresh();
      options.onReady?.(loaded);
    } catch (error) {
      if (own.signal.aborted) return;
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
