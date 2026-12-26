import { unit } from "./drawing";

/** Progress of `t` between two instants, clamped, before any easing. */
export function between(t: number, start: number, end: number) {
  return unit((t - start) / (end - start));
}
export function ease(t: number, start = 0, end = 1) {
  const x = between(t, start, end);
  return x * x * (3 - 2 * x);
}
/** Fast attack, long landing. */
export function out(t: number, start = 0, end = 1) {
  return 1 - (1 - between(t, start, end)) ** 4;
}
/** Slow start, brutal end. */
export function into(t: number, start = 0, end = 1) {
  return between(t, start, end) ** 3;
}
/** Strong acceleration then strong braking, for camera moves that hide a cut in the middle. */
export function snap(t: number, start = 0, end = 1) {
  const x = between(t, start, end);
  return x < 0.5 ? 16 * x ** 5 : 1 - (2 - 2 * x) ** 5 / 2;
}
/** 0, then 1 at the center, then 0. */
export function pulse(t: number, middle = 0.5, reach = 0.15) {
  return ease(reach - Math.abs(t - middle), 0, reach);
}
/** Full at `start`, fading until `end`. Nothing before. */
export function decay(t: number, start: number, end: number) {
  return t < start ? 0 : (1 - between(t, start, end)) ** 2.4;
}
export function index(t: number, count: number) {
  return Math.min(count - 1, Math.floor(unit(t) * count));
}
/** Follows keyframes `[position, ...values]`, smoothly from one to the next. */
export function track(t: number, keys: readonly (readonly [number, number, number])[]) {
  const next = keys.find(([at]) => at > t) ?? keys.at(-1);
  const last = keys.findLast(([at]) => at <= t) ?? next;
  if (!last || !next) return [0, 0] as const;
  const x = last === next ? 1 : ease(t, last[0], next[0]);
  return [last[1] + (next[1] - last[1]) * x, last[2] + (next[2] - last[2]) * x] as const;
}
/** Stable pseudo random value between 0 and 1. */
export function noise(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
/** Smooth wandering between -1 and 1. */
export function wobble(time: number, seed = 0) {
  const step = Math.floor(time);
  const x = time - step;
  const from = noise(step + seed * 57);
  const to = noise(step + 1 + seed * 57);
  return (from + (to - from) * x * x * (3 - 2 * x)) * 2 - 1;
}
