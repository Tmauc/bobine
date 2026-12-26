import { describe, expect, it } from "vitest";
import {
  compare,
  decode,
  duration,
  encode,
  HANDLES,
  reach,
  SHORTEST,
  START,
  total,
  trim,
} from "../../src/lib/lab/trim/model";
import { describe as say } from "../../src/lib/lab/trim/view";

const delta = (handle: string, frames: number, index: number) =>
  compare(START, trim(START, handle, frames), index);
const still = { moved: 0, longer: 0, first: false, last: false };

describe("trim gestures", () => {
  it("ripples what follows and changes the total", () => {
    expect(delta("ripple-0-out", 8, 0)).toEqual({ ...still, longer: 8, last: true });
    expect(delta("ripple-0-out", 8, 1)).toEqual({ ...still, moved: 8 });
    expect(delta("ripple-1-in", 8, 1)).toEqual({ ...still, longer: -8, first: true });
    expect(delta("ripple-1-in", 8, 2)).toEqual({ ...still, moved: -8 });
    expect(total(trim(START, "ripple-1-out", -8))).toBe(total(START) - 8);
  });
  it("rolls one cut and leaves the third shot alone", () => {
    expect(total(trim(START, "roll-0", 6))).toBe(total(START));
    expect(delta("roll-0", 6, 1)).toEqual({ moved: 6, longer: -6, first: true, last: false });
    expect(delta("roll-0", 6, 2)).toEqual(still);
  });
  it("slips the content without moving anything", () => {
    expect(delta("slip-1", 5, 1)).toEqual({ ...still, first: true, last: true });
    expect(trim(START, "slip-1", 5)[1]?.in).toBe((START[1]?.in ?? 0) - 5);
    expect(delta("slip-1", 5, 2)).toEqual(still);
  });
  it("slides the shot between its neighbours", () => {
    expect(delta("slide-1", -4, 1)).toEqual({ ...still, moved: -4 });
    expect(delta("slide-1", -4, 0).longer).toBe(-4);
    expect(delta("slide-1", -4, 2)).toEqual({ moved: -4, longer: 4, first: true, last: false });
  });
  it("stops where a rush ends or a shot gets too short", () => {
    for (const handle of Object.keys(HANDLES)) {
      const { min, max } = reach(START, handle);
      expect(min).toBeLessThan(0);
      expect(max).toBeGreaterThan(0);
      for (const push of [-999, 999])
        for (const shot of trim(START, handle, push)) {
          expect(shot.in).toBeGreaterThanOrEqual(0);
          expect(shot.out).toBeLessThanOrEqual(shot.length);
          expect(duration(shot)).toBeGreaterThanOrEqual(SHORTEST);
        }
    }
  });
  it("says what moved in words", () => {
    const rolled = trim(START, "roll-0", 1);
    expect(say(START, rolled, 0)).toBe("s’allonge de 1 image");
    expect(say(START, rolled, 1)).toBe("recule de 1 image et raccourcit de 1 image");
    expect(say(START, rolled, 2)).toBe("ne bouge pas");
  });
  it("shares a sequence and refuses an impossible one", () => {
    const edited = trim(START, "slide-1", 7);
    expect(decode(encode(edited))).toEqual(edited);
    for (const text of [null, "", "1-2", "0-999_0-50_0-50", "50-20_0-50_0-50", "a_b_c"])
      expect(decode(text)).toBe(START);
  });
});
