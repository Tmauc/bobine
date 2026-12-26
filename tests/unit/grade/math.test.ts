import { describe, expect, it } from "vitest";
import { exportCube } from "../../../src/lib/grade/cube";
import { gamutMatrix } from "../../../src/lib/grade/gamut";
import type { Gamut } from "../../../src/lib/grade/gamut";
import { LOOK_PRESETS, parseLook } from "../../../src/lib/grade/look";
import { createGradeTransform, INPUT_PROFILES } from "../../../src/lib/grade/pipeline";
import { decodeTransfer, encodeTransfer } from "../../../src/lib/grade/transfer";
import type { Transfer } from "../../../src/lib/grade/transfer";
import { transform } from "../../../src/lib/grade/vector";
import type { RGB } from "../../../src/lib/grade/vector";

describe("manufacturer transfer curves", () => {
  it.each([
    ["s-log3", 95, 420, 598],
    ["v-log", 128, 433, 602],
    ["logc3", 95, 400, 572],
  ] satisfies [Transfer, number, number, number][])(
    "encodes %s black, grey and white",
    (curve, black, grey, white) => {
      // Sony and Panasonic publish the three code values. ARRI publishes black and grey,
      // with the 90% value evaluated from the EI 800 exposure-parameter table.
      for (const [linear, code] of [
        [0, black],
        [0.18, grey],
        [0.9, white],
      ] as const) {
        expect(Math.round(encodeTransfer(linear, curve) * 1023)).toBe(code);
      }
    },
  );

  it("matches the Blackmagic transfer table", () => {
    for (const [linear, code] of [
      [-0.01, -0.104443],
      [0, 0],
      [0.18, 0.336043],
      [1, 0.513837],
      [100, 1],
    ] as const) {
      expect(encodeTransfer(linear, "davinci-intermediate")).toBeCloseTo(code, 6);
    }
    expect(encodeTransfer(0.9, "davinci-intermediate")).toBeCloseTo(0.502784, 6);
  });

  it("distinguishes sRGB and ideal-black gamma 2.4", () => {
    expect(decodeTransfer(0.04045, "srgb")).toBeCloseTo(0.0031308, 8);
    expect(encodeTransfer(0.18, "srgb")).toBeCloseTo(0.461356, 6);
    expect(encodeTransfer(0.18, "rec709-gamma24")).toBeCloseTo(0.489437, 6);
  });

  it.each([
    "linear",
    "srgb",
    "rec709-gamma24",
    "s-log3",
    "logc3",
    "v-log",
    "davinci-intermediate",
  ] satisfies Transfer[])("round-trips extended range through %s", (curve) => {
    for (const linear of [-0.1, 0, 0.001, 0.003, 0.01, 0.010591, 0.01125, 0.18, 0.9, 1, 4, 20]) {
      expect(decodeTransfer(encodeTransfer(linear, curve), curve)).toBeCloseTo(linear, 6);
    }
  });
});

describe("gamut transforms", () => {
  it.each([
    "s-gamut3-cine",
    "arri-wide-gamut3",
    "davinci-wide-gamut",
    "v-gamut",
    "rec709",
  ] satisfies Gamut[])("preserves D65 and round-trips %s", (gamut) => {
    const to709 = gamutMatrix(gamut, "rec709");
    const from709 = gamutMatrix("rec709", gamut);
    for (const channel of transform(to709, [1, 1, 1])) {
      expect(channel).toBeCloseTo(1, 12);
    }
    const sample: RGB = [-0.04, 0.18, 1.2];
    transform(from709, transform(to709, sample)).forEach((value, i) => {
      expect(value).toBeCloseTo(sample[i] ?? 0, 12);
    });
  });

  it("matches Panasonic's published linear V-Gamut to BT.709 red primary", () => {
    const [r, g, b] = transform(gamutMatrix("v-gamut", "rec709"), [1, 0, 0]);
    expect(r).toBeCloseTo(1.806576, 6);
    expect(g).toBeCloseTo(-0.17009, 6);
    expect(b).toBeCloseTo(-0.025206, 6);
  });
});

describe("looks and LUT", () => {
  it("keeps the neutral look at identity in the same display encoding", () => {
    const transform = createGradeTransform();
    for (const sample of [
      [0, 0, 0],
      [0.13, 0.5, 0.97],
      [0.7, 0.01, 0.05],
      [1, 1, 1],
    ] as const) {
      const [r, g, b] = transform(sample);
      expect(r).toBeCloseTo(sample[0], 12);
      expect(g).toBeCloseTo(sample[1], 12);
      expect(b).toBeCloseTo(sample[2], 12);
    }
  });

  it("validates the full look shape and bounds finite numbers", () => {
    expect(parseLook(JSON.parse(JSON.stringify(LOOK_PRESETS.warm)))).toEqual(LOOK_PRESETS.warm);
    expect(parseLook({ ...LOOK_PRESETS.neutral, temperature: 5, gamma: [0, 1, 10] })).toMatchObject(
      {
        temperature: 1,
        gamma: [0.25, 1, 4],
      },
    );
    expect(parseLook({ ...LOOK_PRESETS.neutral, gain: [1, 1, Infinity] })).toBeNull();
    expect(parseLook({ ...LOOK_PRESETS.neutral, mystery: "x" })).toBeNull();
    expect(parseLook({ ...LOOK_PRESETS.neutral, version: 2 })).toBeNull();
    expect(parseLook({ version: 1 })).toBeNull();
  });

  it("maps highlights while preserving mid-grey and achromatic pixels", () => {
    const convert = createGradeTransform(LOOK_PRESETS.neutral, {
      input: INPUT_PROFILES.davinci,
      toneMap: "shoulder",
    });
    const mid = encodeTransfer(0.18, "davinci-intermediate");
    expect(convert([mid, mid, mid])[0]).toBeCloseTo(encodeTransfer(0.18, "srgb"), 10);
    const white = encodeTransfer(10, "davinci-intermediate");
    const result = convert([white, white, white]);
    expect(result[0]).toBeLessThan(1);
    expect(result[0]).toBeCloseTo(result[1], 12);
    expect(result[1]).toBeCloseTo(result[2], 12);
  });

  it("exports the whole 33³ grid in red-fastest order", () => {
    const [size, min, max, ...entries] = exportCube(LOOK_PRESETS.neutral).trim().split("\n");
    expect([size, min, max]).toEqual(["LUT_3D_SIZE 33", "DOMAIN_MIN 0 0 0", "DOMAIN_MAX 1 1 1"]);
    expect(entries).toHaveLength(35937);
    expect(entries[0]).toBe("0.0000000 0.0000000 0.0000000");
    expect(entries[1]).toBe("0.0312500 0.0000000 0.0000000");
    expect(entries[33]).toBe("0.0000000 0.0312500 0.0000000");
    expect(entries[1089]).toBe("0.0000000 0.0000000 0.0312500");
    expect(entries.at(-1)).toBe("1.0000000 1.0000000 1.0000000");
    expect(entries.every((line) => /^(?:[01]\.\d{7} ){2}[01]\.\d{7}$/.test(line))).toBe(true);
  });
});
