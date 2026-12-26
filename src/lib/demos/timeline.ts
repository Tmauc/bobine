import { black, clip, green, layer, magenta, rect, red, white, yellow } from "./drawing";
import { write } from "./lettering";
import type { ShotName } from "./media";
import type { Frame, View } from "./model";
import { peak, type WaveName } from "./waves";

/** Times are in seconds of the finished edit. A cut lasts until the next one. */
export interface Cut extends View {
  /** Without a shot, the screen stays black. */
  shot?: ShotName;
  start: number;
  /** Zoom gained per second. */
  push?: number;
}
type Track = "Voix" | "Musique" | "Ambiance" | "Effets";
export interface Sound {
  track: Track;
  wave: WaveName;
  start: number;
  end: number;
  /** Second of the sound heard first. */
  from?: number;
  /** Volume keyframes, linear between two points. */
  gain?: readonly (readonly [time: number, value: number])[];
}
interface Note {
  from: number;
  to: number;
  text: string;
}
export interface Sequence {
  length: number;
  cuts: readonly Cut[];
  sounds?: readonly Sound[];
  notes?: readonly Note[];
}

const colors: Record<Track, string> = {
  Voix: yellow,
  Musique: magenta,
  Ambiance: green,
  Effets: red,
};
const gutter = 112;
const right = 944;
const rulerHeight = 38;
const filmHeight = 58;
const soundHeight = 44;

export function level(sound: Sound, time: number) {
  if (time < sound.start || time >= sound.end) return 0;
  const { gain } = sound;
  if (!gain?.length) return 1;
  const next = gain.findIndex(([at]) => at > time);
  const after = gain[next];
  const before = gain[next === -1 ? gain.length - 1 : next - 1];
  if (!before) return after?.[1] ?? 1;
  if (!after) return before[1];
  return before[1] + ((after[1] - before[1]) * (time - before[0])) / (after[0] - before[0]);
}

export function cutIndex(cuts: readonly Cut[], time: number) {
  return Math.max(
    0,
    cuts.findLastIndex(({ start }) => start <= time + 1e-6),
  );
}

function tracksOf({ sounds = [] }: Sequence) {
  return [...new Set(sounds.map(({ track }) => track))];
}

export function timelineTop(sequence: Sequence) {
  return 540 - rulerHeight - filmHeight - 8 - tracksOf(sequence).length * (soundHeight + 4) - 8;
}

function filmstrip(f: Frame, sequence: Sequence, y: number, x: (time: number) => number) {
  const current = cutIndex(sequence.cuts, f.time);
  sequence.cuts.forEach((cut, i) => {
    const from = x(cut.start);
    const width = x(sequence.cuts[i + 1]?.start ?? sequence.length) - from - 2;
    layer(f.c, () => {
      f.c.globalAlpha = i === current ? 1 : 0.5;
      const { shot } = cut;
      if (!shot) rect(f.c, "#333333", from, y, width, filmHeight);
      else
        clip(f.c, from, y, width, filmHeight, () => {
          const tile = Math.max(filmHeight * 1.6, Math.min(width, filmHeight * 2.4));
          for (let left = from; left < from + width; left += tile)
            f.shot(shot, { ...cut, area: [left, y, tile, filmHeight] });
        });
    });
    if (i === current) {
      f.c.strokeStyle = white;
      f.c.lineWidth = 3;
      f.c.strokeRect(from + 1.5, y + 1.5, width - 3, filmHeight - 3);
    }
  });
}

function soundClip(f: Frame, sound: Sound, y: number, x: (time: number) => number) {
  const { c, time } = f;
  const from = x(sound.start);
  const width = x(sound.end) - from - 2;
  const perPixel = (sound.end - sound.start) / (width + 2);
  layer(c, () => {
    c.globalAlpha = time >= sound.start && time < sound.end ? 1 : 0.5;
    rect(c, colors[sound.track], from, y, width, soundHeight);
    c.fillStyle = black;
    for (let left = 2; left < width - 2; left += 4) {
      const at = sound.start + left * perPixel;
      const height = peak(sound.wave, (sound.from ?? 0) + at - sound.start) * level(sound, at);
      const half = Math.max(1, (height * (soundHeight - 8)) / 2);
      c.fillRect(from + left, y + soundHeight / 2 - half, 2.5, half * 2);
    }
    if (!sound.gain) return;
    c.beginPath();
    for (let left = 0; left <= width; left += 2)
      c.lineTo(
        from + left,
        y + soundHeight - 4 - (soundHeight - 8) * level(sound, sound.start + left * perPixel),
      );
    c.strokeStyle = white;
    c.lineWidth = 3;
    c.stroke();
  });
}

function drawNote(f: Frame, note: Note, y: number, x: (time: number) => number) {
  const from = x(note.from);
  const to = x(note.to);
  rect(f.c, white, from, y + 27, Math.max(4, to - from - 2), 5);
  const align = from > 620 ? "right" : "left";
  const style = { size: 20, face: "text", weight: 650, align } as const;
  write(f.c, note.text, align === "right" ? to - 2 : from, y + 19, style);
}

/** The lower part of the frame: pictures, sounds and a playhead at the current time. */
export function drawTimeline(f: Frame, sequence: Sequence) {
  const top = timelineTop(sequence);
  const x = (time: number) => gutter + ((right - gutter) * time) / sequence.length;
  rect(f.c, black, 0, top, 960, 540 - top);
  for (const note of sequence.notes ?? []) drawNote(f, note, top, x);
  const filmTop = top + rulerHeight;
  const style = { size: 19, face: "text", weight: 600, align: "left", color: "#ababab" } as const;
  write(f.c, "Image", 16, filmTop + filmHeight / 2 + 7, style);
  filmstrip(f, sequence, filmTop, x);
  tracksOf(sequence).forEach((track, i) => {
    const y = filmTop + filmHeight + 8 + i * (soundHeight + 4);
    write(f.c, track, 16, y + soundHeight / 2 + 7, style);
    for (const sound of sequence.sounds ?? []) if (sound.track === track) soundClip(f, sound, y, x);
  });
  const head = x(Math.min(f.time, sequence.length));
  rect(f.c, white, head - 2, top + 34, 4, 540 - top - 40);
  rect(f.c, white, head - 8, top + 34, 16, 9);
}
