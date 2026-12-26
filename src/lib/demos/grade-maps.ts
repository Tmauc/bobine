import { clamp, dot, LUMA, mapRGB, type RGB } from "../grade/vector";
import type { Recolor } from "./fx-cube";
import { ease } from "./timing";

/** Color operations of the demos, on display-encoded values as a node receives them. */

export type Curve = (value: number) => number;

export const mix = (from: RGB, to: RGB, amount: number): RGB =>
  mapRGB(from, (value, i) => value + (to[i] - value) * amount);

/** Contrast around the middle, without breaking at the ends. */
export const sCurve =
  (amount: number): Curve =>
  (x) =>
    x + amount * (ease(x) - x);

/** The same curve on red, green and blue: colors move apart with the contrast. */
export const linked =
  (curve: Curve): Recolor =>
  (rgb) =>
    mapRGB(rgb, curve);

/** The curve on Y alone: color differences stay as they are. */
export const lumaOnly =
  (curve: Curve): Recolor =>
  (rgb) => {
    const y = dot(rgb, LUMA);
    return mapRGB(rgb, (value) => value + curve(y) - y);
  };

export const flatten =
  (contrast: number, middle = 0.45): Curve =>
  (x) =>
    middle + (x - middle) * contrast;

/** Straight above the anchor. Below it, the toe is lifted and lands with a soft slope. */
export const softToe =
  (lift: number, anchor: number): Curve =>
  (x) =>
    x < anchor ? x + lift * (1 - x / anchor) ** 2 : x;

const overlay = (base: number, top: number) =>
  base < 0.5 ? 2 * base * top : 1 - 2 * (1 - base) * (1 - top);

/** A layer with little color and more contrast, in Overlay over the picture. */
export const bleach =
  (gain: number): Recolor =>
  (rgb) => {
    const y = dot(rgb, LUMA);
    const layer = mapRGB(rgb, (value) => clamp((y + (value - y) * 0.12 - 0.45) * 1.15 + 0.45));
    return mapRGB(rgb, (value, i) => value + (overlay(value, layer[i]) - value) * gain);
  };

/** Color difference plane of the vectorscope, neutral at 0,0. */
export type Chroma = readonly [cb: number, cr: number];
type Push = (chroma: Chroma, y: number) => Chroma;

/** Moves colors on the vectorscope without touching their luma. */
const inChroma =
  (push: Push): Recolor =>
  (rgb) => {
    const y = dot(rgb, LUMA);
    const [cb, cr] = push([(rgb[2] - y) / 1.8556, (rgb[0] - y) / 1.5748], y);
    const r = y + cr * 1.5748;
    const b = y + cb * 1.8556;
    return [r, (y - LUMA[0] * r - LUMA[2] * b) / LUMA[1], b];
  };

const near = ([x, y]: Chroma, [cx, cy]: Chroma, reach: number) =>
  Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * reach ** 2));

/** Push Points: colors around the click move away from it, the farther ones stay. */
export const pushPoints = (center: Chroma, amount: number, reach: number) =>
  inChroma((from) => {
    const push = amount * near(from, center, reach);
    return [from[0] + (from[0] - center[0]) * push, from[1] + (from[1] - center[1]) * push];
  });

interface Stroke {
  from: Chroma;
  to: Chroma;
  amount: number;
  /** 1 holds the neutral center in place, 0 lets it be dragged along. */
  pin: number;
}
/** Pinned, the colors between the center and the start follow in proportion, like a stretched sheet. */
export const chromaStroke = ({ from, to, amount, pin }: Stroke) =>
  inChroma((color) => {
    const [cb, cr] = color;
    const along = cb * from[0] + cr * from[1];
    const length = Math.hypot(...from);
    const sameHue = ease(along / (length * Math.hypot(cb, cr) || 1), 0.6, 0.9);
    const held = clamp(along / length ** 2, 0, 1.3) * sameHue;
    const loose = near(color, from, 0.11);
    const move = amount * (loose + (held - loose) * pin);
    return [cb + (to[0] - from[0]) * move, cr + (to[1] - from[1]) * move];
  });

/** Share of a tone zone that starts at `least` and is full after `falloff`. */
export const zone = (y: number, least: number, falloff: number) => ease(y, least, least + falloff);

/** Compress Hue on the qualified hues: 0.5 brings them half way to the target. */
export const compressHue = (target: number, amount: number) =>
  inChroma(([cb, cr]) => {
    const away = Math.atan2(cr, cb) - target;
    const turn = Math.atan2(Math.sin(away), Math.cos(away));
    const hue = target + turn * (1 - amount * ease(1.3 - Math.abs(turn), 0, 0.3));
    const size = Math.hypot(cb, cr);
    return [Math.cos(hue) * size, Math.sin(hue) * size];
  });
