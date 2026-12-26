import { createStretch } from "../dom/stretch";

const START = 0.3;
const REST = 0.46;
const ROLL_MS = 900;
const STEP = 0.02;
const RANGE = [0.24, 0.72] as const;

function px(value: string): number {
  return Number.parseFloat(value) || 0;
}

/** The rolling edit: one cut shared by the picture, its waveform and the two words. */
export function mountHero(): void {
  const root = document.querySelector<HTMLElement>("#hero");
  const slider = root?.querySelector<HTMLElement>(".hero-cut");
  const picture = root?.querySelector<HTMLElement>(".hero-pic");
  if (!root || !slider || !picture) return;
  const panels = Array.from(root.querySelectorAll<HTMLElement>(".hero-words a"), (panel) => {
    const word = panel.querySelector("b");
    if (!word) throw new Error("Missing hero word");
    return { panel, side: 0, stretch: createStretch(word) };
  });

  let cut = REST;
  let width = root.clientWidth;
  let [low, high]: [number, number] = [...RANGE];
  let roll = 0;
  let touched = false;
  let onCut: ((cut: number) => void) | undefined;

  function set(next: number): void {
    if (!root || !slider) return;
    cut = Math.min(high, Math.max(low, next));
    root.style.setProperty("--cut", `${cut * 100}%`);
    root.style.setProperty("--cut-px", `${cut * width}px`);
    slider.setAttribute("aria-valuenow", String(Math.round(cut * 100)));
    panels.forEach(({ side, stretch }, index) => {
      stretch.fit((index ? 1 - cut : cut) * width - side);
    });
    onCut?.(cut);
  }

  function layout(): void {
    if (!root || !slider) return;
    width = root.clientWidth;
    for (const item of panels) {
      const style = getComputedStyle(item.panel);
      item.side = px(style.paddingLeft) + px(style.paddingRight) + 1;
      item.stretch.measure();
    }
    const [left, right] = panels.map(({ side, stretch }) => (side + stretch.narrowest) / width);
    low = Math.min(REST, Math.max(RANGE[0], left ?? 0));
    high = Math.max(REST, Math.min(RANGE[1], 1 - (right ?? 0)));
    slider.setAttribute("aria-valuemin", String(Math.round(low * 100)));
    slider.setAttribute("aria-valuemax", String(Math.round(high * 100)));
    set(cut);
  }

  /** Any gesture ends the arrival, even one made before the fonts are ready. */
  function take(next: number): void {
    touched = true;
    cancelAnimationFrame(roll);
    set(next);
  }

  function arrive(): void {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const began = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - began) / ROLL_MS);
      set(START + (REST - START) * (1 - Math.pow(1 - t, 4)));
      roll = t < 1 ? requestAnimationFrame(frame) : 0;
    };
    roll = requestAnimationFrame(frame);
  }

  function drag(event: PointerEvent): void {
    take((event.clientX - (root?.getBoundingClientRect().left ?? 0)) / width);
  }
  for (const surface of [slider, picture]) {
    surface.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      surface.setPointerCapture(event.pointerId);
      drag(event);
    });
    surface.addEventListener("pointermove", (event) => {
      if (surface.hasPointerCapture(event.pointerId)) drag(event);
    });
  }
  slider.addEventListener("keydown", (event) => {
    const moves: Record<string, number> = {
      ArrowLeft: cut - STEP,
      ArrowDown: cut - STEP,
      ArrowRight: cut + STEP,
      ArrowUp: cut + STEP,
      Home: low,
      End: high,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    take(next);
  });

  void document.fonts.load("800 100px 'Anybody Variable'").then(() => {
    layout();
    new ResizeObserver(layout).observe(root);
    arrive();
  });
  // The pictures and the words come first, the scopes fill in when the page is quiet.
  const fill = async () => {
    const { mountScopes } = await import("./hero-scopes");
    onCut = await mountScopes(root);
    onCut(cut);
  };
  if ("requestIdleCallback" in window) requestIdleCallback(() => void fill());
  else setTimeout(() => void fill(), 300);
}
