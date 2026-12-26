export type DisplayTransfer = "srgb" | "rec709-gamma24";

export type Transfer = DisplayTransfer | "linear" | keyof typeof logCurves;

const sonyCut = 0.01125;
const sonyCodeCut = 171.2102946929;
const davinciScale = 0.07329248;
const arriSlope = 5.367655;
const arriToe = 0.092809;
const arriCut = 0.010591;

// E = slope * L + toe below the cut, scale * log_base(a * L + b) + offset above it.
// Keep the cut points from the specifications to preserve their published rounding.
export const logCurves = {
  // https://www.sony.jp/ls-camera/knowledge/pdf/TechnicalSummary_for_S-Gamut3Cine_S-Gamut3_S-Log3_V1_00.pdf
  "s-log3": {
    linearCut: sonyCut,
    codeCut: sonyCodeCut / 1023,
    base: 10,
    a: 1 / 0.19,
    b: 0.01 / 0.19,
    scale: 261.5 / 1023,
    offset: 420 / 1023,
    slope: (sonyCodeCut - 95) / sonyCut / 1023,
    toe: 95 / 1023,
  },
  // SUP 3.x, EI 800, exposure value (scene-linear reflection).
  // https://www.arri.com/resource/blob/31918/66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf
  logc3: {
    linearCut: arriCut,
    codeCut: arriSlope * arriCut + arriToe,
    base: 10,
    a: 5.555556,
    b: 0.052272,
    scale: 0.24719,
    offset: 0.385537,
    slope: arriSlope,
    toe: arriToe,
  },
  // https://pro-av.panasonic.net/jp/cinema_camera_varicam_eva/support/pdf/VARICAM_V-Log_V-Gamut.pdf
  "v-log": {
    linearCut: 0.01,
    codeCut: 0.181,
    base: 10,
    a: 1,
    b: 0.00873,
    scale: 0.241514,
    offset: 0.598206,
    slope: 5.6,
    toe: 0.125,
  },
  // https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf
  "davinci-intermediate": {
    linearCut: 0.00262409,
    codeCut: 0.02740668,
    base: 2,
    a: 1,
    b: 0.0075,
    scale: davinciScale,
    offset: 7 * davinciScale,
    slope: 10.44426855,
    toe: 0,
  },
};

// https://www.w3.org/TR/css-color-4/#predefined-sRGB
export const srgb = {
  linearCut: 0.0031308,
  codeCut: 0.04045,
  slope: 12.92,
  scale: 1.055,
  offset: 0.055,
};
// Ideal black (BT.1886). https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en
export const displayGamma = 2.4;

export const signedPow = (value: number, exponent: number): number =>
  Math.sign(value) * Math.pow(Math.abs(value), exponent);

/** Extended-range decoding. Camera log inputs use full-range normalized code values. */
export function decodeTransfer(code: number, transfer: Transfer): number {
  if (transfer === "linear") return code;
  if (transfer === "rec709-gamma24") return signedPow(code, displayGamma);
  if (transfer === "srgb") {
    const magnitude = Math.abs(code);
    return magnitude <= srgb.codeCut
      ? code / srgb.slope
      : Math.sign(code) * Math.pow((magnitude + srgb.offset) / srgb.scale, displayGamma);
  }
  const { a, b, base, scale, offset, slope, toe, codeCut } = logCurves[transfer];
  return code < codeCut ? (code - toe) / slope : (Math.pow(base, (code - offset) / scale) - b) / a;
}

/** Extended-range encoding. Apply any display clipping after this function. */
export function encodeTransfer(linear: number, transfer: Transfer): number {
  if (transfer === "linear") return linear;
  if (transfer === "rec709-gamma24") return signedPow(linear, 1 / displayGamma);
  if (transfer === "srgb") {
    const magnitude = Math.abs(linear);
    return magnitude <= srgb.linearCut
      ? linear * srgb.slope
      : Math.sign(linear) * (srgb.scale * Math.pow(magnitude, 1 / displayGamma) - srgb.offset);
  }
  const { a, b, base, scale, offset, slope, toe, linearCut } = logCurves[transfer];
  return linear < linearCut
    ? linear * slope + toe
    : (scale * Math.log(a * linear + b)) / Math.log(base) + offset;
}
