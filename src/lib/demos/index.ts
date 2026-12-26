import { findDemo } from "./catalog";
import { playerControls, previewControls } from "./controls";
import { loadFonts } from "./lettering";
import { loadFilm } from "./media";
import { createDemo, type Demo, type Settings } from "./model";
import { createPlayback } from "./playback";

export type { Demo };

export async function loadDemo(id: string, settings: Settings = {}): Promise<Demo> {
  const definition = await findDemo(id);
  if (!definition) throw new RangeError(`Unknown demo: ${id}`);
  const films = definition.sources.map(async (name) => [name, await loadFilm(name)] as const);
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
  let loading = false;
  let visible = false;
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
    loading = true;
    try {
      const loaded = await loadDemo(id, options);
      if (signal.aborted || !visible) return;
      const density = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.min(1280, Math.max(320, Math.round(canvas.clientWidth * density)));
      canvas.width = width;
      canvas.height = Math.round((width * 9) / 16);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", loaded.description);
      demo = loaded;
      clock.setDuration(loaded.duration);
      if (resting) clock.seek(loaded.poster);
      refresh();
      options.onReady?.(loaded);
    } catch (error) {
      demo = undefined;
      if (!signal.aborted) options.onError?.(error);
    } finally {
      loading = false;
    }
  }

  /** Off screen, the demo lets go of its pictures. They come back from the cache. */
  const observer = new IntersectionObserver((entries) => {
    visible = entries.at(-1)?.isIntersecting ?? false;
    refresh();
    if (!visible) demo = undefined;
    else if (!demo && !loading) void prepare();
  });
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
      demo = undefined;
    },
  });
}
