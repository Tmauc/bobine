import type { Look } from "../grade";

type Tone = "lift" | "gamma" | "gain";
type Triplet = readonly [number, number, number];

/** Puck position on the Cb (right) and Cr (up) axes, like a vectorscope, plus the master level. */
export interface Wheel {
  readonly x: number;
  readonly y: number;
  readonly level: number;
}

const LUMA = [0.2126, 0.7152, 0.0722] as const;
const RED = 1.5748;
const BLUE = 1.8556;
/** Colour reach of each wheel at the rim. */
const REACH = { lift: 0.06, gamma: 0.22, gain: 0.26 } as const;

/** Colour push with zero luma, so a wheel never changes the exposure by itself. */
function push(x: number, y: number): Triplet {
  const red = RED * y;
  const blue = BLUE * x;
  return [red, -(LUMA[0] * red + LUMA[2] * blue) / LUMA[1], blue];
}

export function toLook(tone: Tone, { x, y, level }: Wheel): Triplet {
  const reach = REACH[tone];
  const [r, g, b] = push(x, y);
  if (tone === "lift") return [level + r * reach, level + g * reach, level + b * reach];
  return [level * (1 + r * reach), level * (1 + g * reach), level * (1 + b * reach)];
}

export function toWheel(tone: Tone, look: Look): Wheel {
  const [r, g, b] = look[tone];
  const level = LUMA[0] * r + LUMA[1] * g + LUMA[2] * b;
  const scale = REACH[tone] * (tone === "lift" ? 1 : level || 1);
  return { x: (b - level) / scale / BLUE, y: (r - level) / scale / RED, level };
}

/** Keep the puck inside the rim. */
export function inside(x: number, y: number): Pick<Wheel, "x" | "y"> {
  const radius = Math.max(1, Math.hypot(x, y));
  return { x: x / radius, y: y / radius };
}
