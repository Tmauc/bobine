import type { Sound } from "./timeline";

/** Volume of a sound at a moment of the edit, from its keyframes. */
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
