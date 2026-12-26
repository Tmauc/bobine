import type { mountDemo } from "../demos";
import { mountSound } from "./sound";

type Mount = typeof mountDemo;

function nearScreen(nodes: Iterable<HTMLElement>, start: (node: HTMLElement) => void): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        start(target);
      }
    },
    { rootMargin: "200px" },
  );
  for (const node of nodes) observer.observe(node);
}

/** The still or the name underneath takes over. */
function drop(canvas: HTMLCanvasElement, error: unknown): void {
  console.error(`Demo ${canvas.dataset.demo ?? ""} failed`, error);
  canvas.remove();
}

function preview(mount: Mount, canvas: HTMLCanvasElement, id: string): void {
  mount(canvas, id, {
    target: canvas.closest("a") ?? canvas,
    onReady() {
      canvas.dataset.ready = "";
    },
    onError: (error) => {
      drop(canvas, error);
    },
  });
}

/** Full player: the scrubber follows the demo and drives it frame by frame. */
function player(mount: Mount, canvas: HTMLCanvasElement, id: string): void {
  const root = canvas.closest(".effect-player");
  const range = root?.querySelector<HTMLInputElement>("input[type=range]");
  const button = root?.querySelector<HTMLButtonElement>("button");
  const speaker = root?.querySelector<HTMLButtonElement>("button[data-sound]");
  const demo = mount(canvas, id, {
    mode: "player",
    onReady(loaded) {
      canvas.dataset.ready = "";
      sound?.ready(loaded);
    },
    onFrame(position, playing) {
      sound?.follow(position, playing);
      if (range) range.value = String(position);
      if (button) button.textContent = playing ? "Pause" : "Lire";
    },
    onError: (error) => {
      drop(canvas, error);
      if (root?.querySelector(".still")) return;
      root?.closest(".effect-head")?.classList.add("effect-head-plain");
      root?.remove();
    },
  });
  const sound = speaker ? mountSound(speaker, canvas, demo) : undefined;
  range?.addEventListener("input", () => {
    demo.seek(range.valueAsNumber);
  });
  button?.addEventListener("click", () => {
    if (demo.playing) demo.pause();
    else demo.play();
  });
}

export function mountDemos(): void {
  nearScreen(document.querySelectorAll<HTMLCanvasElement>("canvas[data-demo]"), (canvas) => {
    const id = canvas.dataset.demo;
    if (!(canvas instanceof HTMLCanvasElement) || !id) return;
    void import("../demos").then(({ mountDemo }) => {
      (canvas.dataset.player === undefined ? preview : player)(mountDemo, canvas, id);
    });
  });
}
