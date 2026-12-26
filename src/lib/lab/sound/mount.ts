import { peak } from "../../demos/waves";
import { playPieces } from "../audio";
import { part, parts, press, readShared, signed, writeShared } from "../dom";
import { mountHandle } from "../drag";
import {
  clampOffset,
  CUT,
  describeCut,
  FPS,
  heardAt,
  LENGTH,
  piecesFor,
  PRESETS,
  REACH,
  readOffset,
  soundCut,
} from "./model";

/** Draw both sounds as they will be heard: the wave of the drums moves with their entry. */
function drawWave(canvas: HTMLCanvasElement, offset: number): void {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  const styles = getComputedStyle(canvas);
  context.clearRect(0, 0, width, height);
  context.fillStyle = styles.getPropertyValue("--on-flat");
  for (let x = 0; x < width; x += 4) {
    const heard = heardAt(offset, (x / width) * LENGTH);
    const size = heard ? peak(heard.sound, heard.time) * height * 0.86 : 0;
    context.fillRect(x, (height - size) / 2, 3, Math.max(2, size));
  }
}

export function mount(root: HTMLElement): void {
  const track = part(root, ".cut-track", HTMLElement);
  const handle = part(root, ".cut-handle", HTMLElement);
  const wave = part(root, "canvas", HTMLCanvasElement);
  const status = part(root, ".tool-status", HTMLElement);
  const button = part(root, "[data-play]", HTMLButtonElement);
  const presets = parts(root, "[data-preset]");
  let offset = readOffset(readShared(root).get("decalage"));
  let grabbed = offset;
  let stop: (() => void) | undefined;

  function show(next: number): void {
    offset = clampOffset(next);
    stop?.();
    root.style.setProperty("--sound", String(soundCut(offset) / LENGTH));
    status.textContent = describeCut(offset);
    handle.setAttribute("aria-valuenow", String(offset));
    handle.setAttribute("aria-valuetext", `${signed(offset)} images. ${describeCut(offset)}`);
    press(presets, (preset) => Number(preset.dataset.preset) === offset);
    drawWave(wave, offset);
  }
  const remember = () => {
    writeShared(root, { decalage: String(offset) });
  };
  function paint(time: number | null): void {
    root.toggleAttribute("data-playing", time !== null);
    button.textContent = time === null ? "Écouter la coupe" : "Arrêter";
    if (time === null) {
      stop = undefined;
      delete root.dataset.picture;
      return;
    }
    root.style.setProperty("--at", String(time / LENGTH));
    root.dataset.picture = time < CUT ? "a" : "b";
  }

  mountHandle(handle, {
    track,
    grab() {
      grabbed = offset;
    },
    drag(fraction) {
      const next = clampOffset(grabbed + fraction * LENGTH * FPS);
      if (next !== offset) show(next);
    },
    step(count) {
      show(count === Infinity ? REACH : count === -Infinity ? -REACH : offset + count);
    },
    done: remember,
  });
  for (const preset of presets)
    preset.addEventListener("click", () => {
      show(Number(preset.dataset.preset ?? PRESETS.straight));
      remember();
    });
  button.addEventListener("click", () => {
    if (stop) {
      stop();
      return;
    }
    playPieces(piecesFor(offset), LENGTH, paint).then(
      (cancel) => {
        stop = cancel;
      },
      () => {
        status.textContent = "Le son n’a pas pu être chargé. Recharge la page pour réessayer.";
      },
    );
  });
  show(offset);
}
