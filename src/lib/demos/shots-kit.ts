import type { ShotName } from "./media";
import type { Cut, Sound } from "./timeline";
import { beat } from "./waves";

/** Framings that keep the subject visible in the wide strip above the timeline. */
const framing: Partial<Record<ShotName, Omit<Cut, "start">>> = {
  cliff: { look: [0.35, 0.45] },
  cliffs: { look: [0.6, 0.55] },
  fawn: { look: [0.55, 0.4] },
  fawnLive: { look: [0.55, 0.4] },
  garden: { look: [0.5, 0.62] },
  koi: { look: [0.5, 0.62] },
  lantern: { look: [0.6, 0.35] },
  pagoda: { look: [0.55, 0.42] },
  rapids: { look: [0.45, 0.58] },
  river: { look: [0.45, 0.58] },
  sunset: { look: [0.6, 0.45] },
  towers: { look: [0.5, 0.45] },
  wing: { look: [0.45, 0.6] },
};

export function take(shot: ShotName, start: number, more: Partial<Cut> = {}): Cut {
  return { ...framing[shot], shot, start, ...more };
}

/** Shots of equal length, one per beat by default. */
export function run(shots: readonly ShotName[], start = 0, length = beat): Cut[] {
  return shots.map((shot, i) => take(shot, start + i * length));
}

/** Shots with their own lengths, in seconds. */
export function lengths(list: readonly (readonly [ShotName, number])[], start = 0): Cut[] {
  let at = start;
  return list.map(([shot, length]) => {
    const cut = take(shot, at);
    at += length;
    return cut;
  });
}

type Gain = Sound["gain"];
export const music = (start: number, end: number, gain?: Gain, from = 0): Sound => ({
  track: "Musique",
  wave: "drums",
  start,
  end,
  gain,
  from,
});
export const voice = (start: number, end: number, gain?: Gain): Sound => ({
  track: "Voix",
  wave: "voice",
  start,
  end,
  gain,
});
/** Starts after the fade in of the recording. */
export const ambience = (start: number, end: number, gain?: Gain, from = 0.5): Sound => ({
  track: "Ambiance",
  wave: "forest",
  start,
  end,
  gain,
  from,
});
export const effect = (
  wave: "impact" | "whoosh" | "wind",
  start: number,
  end: number,
  gain?: Gain,
): Sound => ({ track: "Effets", wave, start, end, gain });
