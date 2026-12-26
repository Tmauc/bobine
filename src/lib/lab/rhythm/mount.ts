import { playPieces } from "../audio";
import { part, parts, press, readShared, writeShared } from "../dom";
import {
  BEATS,
  clampBpm,
  describeRhythm,
  drumsFor,
  PRESETS,
  readCuts,
  seconds,
  shotAt,
  tempoFrom,
  toggleCut,
  type Cuts,
} from "./model";

function isPreset(name: string | undefined): name is keyof typeof PRESETS {
  return name !== undefined && name in PRESETS;
}

export function mount(root: HTMLElement): void {
  const range = part(root, "input[name=bpm]", HTMLInputElement);
  const output = part(root, "output", HTMLOutputElement);
  const button = part(root, "[data-play]", HTMLButtonElement);
  const status = part(root, ".tool-status", HTMLElement);
  const beats = parts(root, "[data-beat]");
  const pictures = parts(root, ".rhythm-stage img");
  const presets = parts(root, "[data-preset]");
  const shared = readShared(root);
  let bpm = clampBpm(Number(shared.get("bpm") ?? NaN));
  let cuts: Cuts = readCuts(shared.get("coupes"));
  let taps: number[] = [];
  let current = 0;
  let stop: (() => void) | undefined;

  function paintBeat(): void {
    const shot = shotAt(cuts, current) % pictures.length;
    pictures.forEach((picture, index) => {
      picture.toggleAttribute("data-on", index === shot);
    });
    beats.forEach((beat, index) => {
      beat.toggleAttribute("data-on", stop !== undefined && index === current);
    });
  }
  function show(): void {
    range.value = String(bpm);
    output.value = `${bpm} BPM`;
    status.textContent = describeRhythm(cuts, bpm);
    beats.forEach((beat, index) => {
      beat.dataset.shot = String(shotAt(cuts, index) % 2);
      beat.setAttribute("aria-pressed", String(cuts.includes(index)));
    });
    press(presets, ({ dataset }) => {
      return isPreset(dataset.preset) && PRESETS[dataset.preset].join() === cuts.join();
    });
    paintBeat();
    writeShared(root, { bpm: String(bpm), coupes: cuts.join(".") });
  }
  function setBpm(next: number): void {
    stop?.();
    bpm = clampBpm(next);
    show();
  }
  function onTime(time: number | null): void {
    if (time === null) stop = undefined;
    button.textContent = time === null ? "Lire" : "Arrêter";
    current = time === null ? 0 : Math.min(BEATS - 1, Math.floor(time / seconds(1, bpm)));
    paintBeat();
  }

  range.addEventListener("input", () => {
    setBpm(range.valueAsNumber);
  });
  root.addEventListener("click", ({ target, timeStamp }) => {
    const pressed = target instanceof Element ? target.closest("button") : null;
    if (!pressed) return;
    const { beat, preset, action } = pressed.dataset;
    if (beat !== undefined) cuts = toggleCut(cuts, Number(beat));
    if (isPreset(preset)) cuts = PRESETS[preset];
    if (beat !== undefined || preset !== undefined) show();
    if (action === "tap") {
      taps = [...taps.slice(-8), timeStamp];
      const tempo = tempoFrom(taps);
      if (tempo) setBpm(tempo);
    }
    if (pressed !== button) return;
    if (stop) {
      stop();
      return;
    }
    playPieces(drumsFor(bpm), seconds(BEATS, bpm), onTime).then(
      (cancel) => {
        stop = cancel;
      },
      () => {
        status.textContent = "Le son n’a pas pu être chargé. Recharge la page pour réessayer.";
      },
    );
  });
  show();
}
