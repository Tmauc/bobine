import { SITE_CONFIG } from "../../config/site";
import {
  createGradeRenderer,
  createScopePainter,
  exportCube,
  INPUT_PROFILES,
  LOOK_PRESETS,
  type Look,
} from "../grade";
import { currentLook, onLook, saveLook, shareLook } from "../look/state";
import { mountPanel } from "./panel";

function isPreset(name: string | undefined): name is keyof typeof LOOK_PRESETS {
  return name !== undefined && name in LOOK_PRESETS;
}

/** The LUT reads and writes the same display encoding, so it goes after the output conversion. */
function download(look: Look, encoding: string | undefined): void {
  const srgb = encoding === "srgb";
  const cube = srgb
    ? exportCube(look)
    : exportCube(look, { input: INPUT_PROFILES.rec709, output: "rec709-gamma24" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([cube], { type: "text/plain" }));
  link.download = `${SITE_CONFIG.id}-look-${srgb ? "srgb" : "rec709-gamma24"}.cube`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function mount(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>(".lab-view");
  const poster = root.querySelector<HTMLImageElement>(".lab-poster img");
  const parade = root.querySelector<HTMLCanvasElement>("[data-scope=parade]");
  const vectorscope = root.querySelector<HTMLCanvasElement>("[data-scope=vectorscope]");
  if (!canvas || !poster || !parade || !vectorscope) return;

  const paint = createScopePainter({ parade, vectorscope });
  const renderer = createGradeRenderer(canvas, {
    onScopes(frame) {
      paint(frame);
      if (frame.sampleCount > 0) root.dataset.live = "";
    },
  });
  const plate = new Image();
  renderer.setSource(poster);

  const panel = mountPanel(root, saveLook);
  const share = root.querySelector<HTMLInputElement>("input[name=share]");
  const unsaved = root.querySelector<HTMLElement>("[data-unsaved]");
  onLook((look, shared, kept) => {
    panel.show(look);
    if (unsaved)
      unsaved.textContent = kept
        ? ""
        : "Ton navigateur refuse d’enregistrer ce réglage. Il disparaîtra quand tu quitteras la page.";
    if (share) share.checked = shared;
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
    if (button?.dataset.action === "cube")
      download(
        currentLook(),
        root.querySelector<HTMLSelectElement>("select[name=encoding]")?.value,
      );
  });
  root.addEventListener("change", ({ target }) => {
    if (!(target instanceof HTMLInputElement)) return;
    if (target.name === "plate") {
      if (target.value === poster.getAttribute("src")) renderer.setSource(poster);
      else {
        plate.src = target.value;
        renderer.setSource(plate);
      }
    }
    if (target === share) shareLook(target.checked);
  });
}
