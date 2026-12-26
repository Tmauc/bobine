import { SITE_CONFIG } from "../../config/site";
import {
  createGradeRenderer,
  createScopePainter,
  exportCube,
  LOOK_PRESETS,
  readLook,
  type Look,
} from "../grade";
import { onLook, saveLook } from "../look/state";
import { mountPanel } from "./panel";

function isPreset(name: string | undefined): name is keyof typeof LOOK_PRESETS {
  return name !== undefined && name in LOOK_PRESETS;
}

function download(look: Look): void {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([exportCube(look)], { type: "text/plain" }));
  link.download = `${SITE_CONFIG.id}-look.cube`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function start(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>(".lab-view");
  const parade = root.querySelector<HTMLCanvasElement>("[data-scope=parade]");
  const vectorscope = root.querySelector<HTMLCanvasElement>("[data-scope=vectorscope]");
  if (!canvas?.dataset.plate || !parade || !vectorscope) return;

  const paint = createScopePainter({ parade, vectorscope });
  const renderer = createGradeRenderer(canvas, {
    onScopes(frame) {
      paint(frame);
      root.dataset.live = "";
    },
  });
  const plate = new Image();
  plate.src = canvas.dataset.plate;
  renderer.setSource(plate);

  const panel = mountPanel(root, saveLook);
  onLook((look) => {
    panel.show(look);
    renderer.setLook(look);
  });

  const split = root.querySelector<HTMLInputElement>("input[name=split]");
  split?.addEventListener("input", () => {
    renderer.setSplit(split.valueAsNumber);
    root.style.setProperty("--split", String(split.valueAsNumber));
  });
  root.addEventListener("click", ({ target }) => {
    const button = target instanceof Element ? target.closest("button") : null;
    const preset = button?.dataset.preset;
    if (isPreset(preset)) saveLook(LOOK_PRESETS[preset]);
    if (button?.dataset.action === "cube") download(readLook());
  });
  root.addEventListener("change", ({ target }) => {
    if (target instanceof HTMLInputElement && target.name === "plate") plate.src = target.value;
  });
}

/** Start each grading desk the first time it comes close to the screen. */
export function mountLabs(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        try {
          start(target);
        } catch {
          target.dataset.unavailable = "";
        }
      }
    },
    { rootMargin: "50%" },
  );
  document.querySelectorAll<HTMLElement>(".lab").forEach((lab) => {
    observer.observe(lab);
  });
}
