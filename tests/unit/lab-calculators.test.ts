import { describe, expect, it } from "vitest";
import {
  crop,
  cropFrame,
  gigabytes,
  nd,
  ndStops,
  shutter,
  shutterAngle,
  shutterTime,
  slowMotion,
  weight,
} from "../../src/lib/lab/calculators/formulas";
import { CALCULATORS } from "../../src/lib/lab/calculators/list";

describe("calculators", () => {
  it("converts between shutter angle and speed", () => {
    expect(shutterTime(25, 180)).toBeCloseTo(1 / 50);
    expect(shutterTime(24, 180)).toBeCloseTo(1 / 48);
    expect(shutterAngle(25, 50)).toBeCloseTo(180);
    expect(shutter({ fps: 25, angle: 180, speed: 100 }).value).toBe("1/50 s");
    expect(shutter({ fps: 25, angle: 180, speed: 100 }).note).toContain("90°");
  });
  it("counts stops and names the filter just below", () => {
    expect(ndStops(800, 50)).toBe(4);
    expect(nd({ measured: 800, wanted: 50 }).value).toBe("ND16");
    expect(nd({ measured: 800, wanted: 50 }).note).toContain("juste ce qu’il faut");
    expect(nd({ measured: 1000, wanted: 50 })).toMatchObject({ value: "ND16" });
    expect(nd({ measured: 1000, wanted: 50 }).note).toContain("0,3");
    expect(nd({ measured: 60, wanted: 50 }).value).toBe("Pas de filtre");
    expect(nd({ measured: 50, wanted: 100 }).value).toBe("Pas de filtre");
  });
  it("weighs files in decimal units", () => {
    expect(gigabytes(100, 60)).toBe(45);
    expect(weight({ bitrate: 100, minutes: 45 }).value).toBe("33,75 Go");
    expect(weight({ bitrate: 800, minutes: 240 }).value).toBe("1,44 To");
    expect(weight({ bitrate: 100, minutes: 45 }).note).toContain("171 minutes");
  });
  it("stretches a take filmed faster than the timeline", () => {
    const result = slowMotion({ filmed: 100, timeline: 25, take: 3 });
    expect(result.value).toBe("12 s");
    expect(result.note).toContain("25 %");
    expect(slowMotion({ filmed: 12, timeline: 24, take: 4 })).toMatchObject({ value: "2 s" });
  });
  it("fits the output shape and warns when pixels run out", () => {
    const vertical = { width: 3840, height: 2160, outWidth: 1080, outHeight: 1920 };
    expect(cropFrame(vertical)).toEqual({ width: 1215, height: 2160, zoom: 1920 / 2160 });
    expect(crop(vertical).note).toContain("113 %");
    expect(crop({ ...vertical, width: 1920, height: 1080 }).note).toContain("agrandie à 178 %");
    const same = { width: 1920, height: 1080, outWidth: 1920, outHeight: 1080 };
    expect(crop(same).note).toContain("100 %");
  });
  it("gives every field its own name, so the address can hold them all", () => {
    const names = CALCULATORS.flatMap(({ fields }) => fields.map(({ name }) => name));
    expect(new Set(names).size).toBe(names.length);
  });
});
