/** Three shots end to end. `in` is the first frame used in the rush, `out` the first one left out. */
export interface Shot {
  readonly length: number;
  readonly in: number;
  readonly out: number;
}
export type Sequence = readonly Shot[];
export const FPS = 25;
/** No shot shorter than this, so every image stays readable and every handle reachable. */
export const SHORTEST = 18;
export const GESTURES = ["ripple", "roll", "slip", "slide"] as const;
export type Gesture = (typeof GESTURES)[number];

export const START: Sequence = [
  { length: 118, in: 50, out: 98 },
  { length: 110, in: 8, out: 62 },
  { length: 110, in: 40, out: 88 },
];

/** One edge of one shot, and the direction it follows when the hand moves right. */
interface Move {
  readonly shot: number;
  readonly edge: "in" | "out";
  readonly sign: 1 | -1;
}
const move = (shot: number, edge: Move["edge"], sign: Move["sign"] = 1): Move => ({
  shot,
  edge,
  sign,
});

/** What each handle moves. Everything else in the sequence stays as it is. */
export const HANDLES: Record<string, readonly Move[]> = {
  "ripple-0-out": [move(0, "out")],
  "ripple-1-in": [move(1, "in")],
  "ripple-1-out": [move(1, "out")],
  "ripple-2-in": [move(2, "in")],
  "roll-0": [move(0, "out"), move(1, "in")],
  "roll-1": [move(1, "out"), move(2, "in")],
  "slip-0": [move(0, "in", -1), move(0, "out", -1)],
  "slip-1": [move(1, "in", -1), move(1, "out", -1)],
  "slip-2": [move(2, "in", -1), move(2, "out", -1)],
  "slide-1": [move(0, "out"), move(2, "in")],
};

export const duration = (shot: Shot) => shot.out - shot.in;
export const total = (sequence: Sequence) =>
  sequence.reduce((sum, shot) => sum + duration(shot), 0);
export const startOf = (sequence: Sequence, index: number) => total(sequence.slice(0, index));

function isValid(sequence: Sequence): boolean {
  return sequence.every(
    (shot) => shot.in >= 0 && shot.out <= shot.length && duration(shot) >= SHORTEST,
  );
}

function shift(sequence: Sequence, handle: string, delta: number): Sequence {
  const result = sequence.map((shot) => ({ ...shot }));
  for (const { shot, edge, sign } of HANDLES[handle] ?? []) {
    const target = result[shot];
    if (target) target[edge] += sign * delta;
  }
  return result;
}

/** How far a handle can go each way before a rush runs out or a shot gets too short. */
export function reach(sequence: Sequence, handle: string): { min: number; max: number } {
  const last = (step: 1 | -1) => {
    let delta = 0;
    while (Math.abs(delta) < 1000 && isValid(shift(sequence, handle, delta + step))) delta += step;
    return delta;
  };
  return { min: last(-1), max: last(1) };
}

export function trim(sequence: Sequence, handle: string, delta: number): Sequence {
  const { min, max } = reach(sequence, handle);
  return shift(sequence, handle, Math.min(max, Math.max(min, Math.round(delta))));
}

/** What a gesture did to one shot, in frames. */
export function compare(before: Sequence, after: Sequence, index: number) {
  const [from, to] = [before[index], after[index]];
  if (!from || !to) throw new RangeError("Unknown shot");
  return {
    moved: startOf(after, index) - startOf(before, index),
    longer: duration(to) - duration(from),
    first: to.in !== from.in,
    last: to.out !== from.out,
  };
}

export const encode = (sequence: Sequence) =>
  sequence.map((shot) => `${shot.in}-${shot.out}`).join("_");

/** Read a shared sequence. Anything impossible gives the starting point back. */
export function decode(text: string | null): Sequence {
  const pairs = text?.split("_").map((pair) => /^(\d{1,3})-(\d{1,3})$/.exec(pair)) ?? [];
  const sequence = START.map((shot, index) => ({
    length: shot.length,
    in: Number(pairs[index]?.[1] ?? NaN),
    out: Number(pairs[index]?.[2] ?? NaN),
  }));
  return pairs.length === START.length && isValid(sequence) ? sequence : START;
}
