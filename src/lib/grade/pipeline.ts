import { gamutMatrix } from "./gamut";
import type { Gamut } from "./gamut";
import { LOOK_PRESETS, parseLook } from "./look";
import type { Look } from "./look";
import { decodeTransfer, encodeTransfer, signedPow } from "./transfer";
import type { DisplayTransfer, Transfer } from "./transfer";
import { clamp, dot, LUMA, mapRGB, transform } from "./vector";
import type { RGB } from "./vector";

export interface GradeOptions {
  readonly input?: { readonly transfer: Transfer; readonly gamut: Gamut };
  readonly output?: DisplayTransfer;
  readonly toneMap?: "none" | "shoulder";
}

export const INPUT_PROFILES = {
  srgb: { transfer: "srgb", gamut: "rec709" },
  rec709: { transfer: "rec709-gamma24", gamut: "rec709" },
  sony: { transfer: "s-log3", gamut: "s-gamut3-cine" },
  arri: { transfer: "logc3", gamut: "arri-wide-gamut3" },
  panasonic: { transfer: "v-log", gamut: "v-gamut" },
  davinci: { transfer: "davinci-intermediate", gamut: "davinci-wide-gamut" },
} as const satisfies Record<string, NonNullable<GradeOptions["input"]>>;

export const SHOULDER_START = 0.6;

export function prepareGrade(look: Look, options: GradeOptions) {
  const valid = parseLook(look);
  if (valid === null) throw new TypeError("Invalid look");
  const input = options.input ?? INPUT_PROFILES.srgb;
  const whiteBalance: RGB = [
    Math.pow(2, 0.5 * valid.temperature + 0.25 * valid.tint),
    Math.pow(2, -0.5 * valid.tint),
    Math.pow(2, -0.5 * valid.temperature + 0.25 * valid.tint),
  ];
  return {
    look: valid,
    matrix: gamutMatrix(input.gamut, "rec709"),
    inputTransfer: input.transfer,
    outputTransfer: options.output ?? "srgb",
    shoulder: options.toneMap === "shoulder",
    whiteBalance,
  };
}

export type PreparedGrade = ReturnType<typeof prepareGrade>;

// Creative controls in linear Rec.709. White balance is RGB scaling rather than chromatic
// adaptation. The wheels, linear contrast and subtractive control are teaching approximations.
function applyCreative(rgb: RGB, { look, whiteBalance }: PreparedGrade): RGB {
  const primary = mapRGB(rgb, (value, channel) => {
    const balanced = value * whiteBalance[channel];
    const lifted = balanced + (1 - clamp(balanced)) * look.lift[channel];
    const adjusted = (lifted + look.offset[channel]) * look.gain[channel];
    const curved = signedPow(adjusted, 1 / look.gamma[channel]);
    return (curved - look.pivot) * look.contrast + look.pivot;
  });
  const luma = dot(primary, LUMA);
  const saturated = mapRGB(primary, (value) => luma + (value - luma) * look.saturation);
  const peak = Math.max(...saturated);
  return mapRGB(saturated, (value) => value - (peak - value) * look.subtractiveSaturation);
}

// A luminance shoulder with unit slope at the join and an asymptote at display white.
function compressHighlights(rgb: RGB): RGB {
  const luma = dot(rgb, LUMA);
  if (luma <= SHOULDER_START) return rgb;
  const excess = luma - SHOULDER_START;
  const mapped = SHOULDER_START + excess / (1 + excess / (1 - SHOULDER_START));
  return mapRGB(rgb, (value) => (value * mapped) / luma);
}

/** Prepare an encoded RGB-to-RGB transform for repeated use, including final clipping. */
export function createGradeTransform(
  look: Look = LOOK_PRESETS.neutral,
  options: GradeOptions = {},
) {
  const grade = prepareGrade(look, options);
  return (rgb: RGB): RGB => {
    const linear = mapRGB(rgb, (value) => decodeTransfer(value, grade.inputTransfer));
    const adjusted = applyCreative(transform(grade.matrix, linear), grade);
    const mapped = grade.shoulder ? compressHighlights(adjusted) : adjusted;
    return mapRGB(mapped, (value) => clamp(encodeTransfer(value, grade.outputTransfer)));
  };
}
