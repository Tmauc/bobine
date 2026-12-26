import type { Piece } from "../audio";
import { decimal } from "../dom";

export const BEATS = 16;
/**
 * Photosensitive safety: a picture changes on beats only, and at 170 beats per minute any second
 * holds three changes at most. Do not raise this limit.
 */
export const BPM = { min: 60, max: 170, start: 100 } as const;
/** Beats on which the picture changes. The first one always opens a shot. */
export type Cuts = readonly number[];
export const PRESETS = {
  every: Array.from({ length: BEATS }, (_, beat) => beat),
  bar: [0, 4, 8, 12],
  breathe: [0, 4, 6, 8, 9, 10, 11, 12],
} as const satisfies Record<string, Cuts>;

export const clampBpm = (bpm: number) =>
  Math.min(BPM.max, Math.max(BPM.min, Math.round(Number.isFinite(bpm) ? bpm : BPM.start)));
export const seconds = (beats: number, bpm: number) => (beats * 60) / bpm;

export function toggleCut(cuts: Cuts, beat: number): Cuts {
  if (beat === 0) return cuts;
  return cuts.includes(beat)
    ? cuts.filter((cut) => cut !== beat)
    : [...cuts, beat].sort((a, b) => a - b);
}
/** Which shot is on screen during a beat. */
export const shotAt = (cuts: Cuts, beat: number) => cuts.filter((cut) => cut <= beat).length - 1;
export const lengths = (cuts: Cuts) => cuts.map((cut, index) => (cuts[index + 1] ?? BEATS) - cut);

/** Tempo from the last taps, in milliseconds. A pause of two seconds starts a new count. */
export function tempoFrom(taps: readonly number[]): number | undefined {
  const gaps: number[] = [];
  for (let index = taps.length - 1; index > 0 && gaps.length < 8; index--) {
    const gap = (taps[index] ?? 0) - (taps[index - 1] ?? 0);
    if (gap > 2000) break;
    if (gap > 0) gaps.push(gap);
  }
  if (gaps.length < 3) return undefined;
  const sorted = gaps.sort((a, b) => a - b);
  return clampBpm(60_000 / (sorted[Math.floor(sorted.length / 2)] ?? 600));
}

/** Two hits of the drum loop, replayed on each beat so the pitch never changes with the tempo. */
export function drumsFor(bpm: number): readonly Piece[] {
  const beat = seconds(1, bpm);
  return PRESETS.every.map((index) => ({
    sound: "drums",
    at: index * beat,
    from: index % 4 === 0 ? 0 : 0.6,
    length: Math.min(0.55, beat),
    level: index % 4 === 0 ? 1 : 0.45,
  }));
}

export function describeRhythm(cuts: Cuts, bpm: number): string {
  const sizes = lengths(cuts);
  const [short, long] = [Math.min(...sizes), Math.max(...sizes)];
  const say = (beats: number) => decimal(seconds(beats, bpm), 2) + " s";
  const all = decimal(seconds(BEATS, bpm), 1) + " s";
  if (sizes.length === 1) return `Un seul plan de ${all}, sans coupe.`;
  return short === long
    ? `${sizes.length} plans de ${say(short)}. Tous durent pareil : au bout de quelques coupes, on devine la suivante.`
    : `${sizes.length} plans, de ${say(short)} à ${say(long)}. Les durées changent : un plan long repose, une série courte relance.`;
}

export function readCuts(text: string | null): Cuts {
  if (!text || !/^\d{1,2}(\.\d{1,2})*$/.test(text)) return PRESETS.breathe;
  const cuts = text.split(".").map(Number);
  return PRESETS.every.filter((beat) => beat === 0 || cuts.includes(beat));
}
