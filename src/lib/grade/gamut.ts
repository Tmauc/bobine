import { dot } from "./vector";
import type { Matrix3, RGB } from "./vector";

type XY = readonly [number, number];
const D65: XY = [0.3127, 0.329];
const primaries = {
  // https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en
  rec709: [
    [0.64, 0.33],
    [0.3, 0.6],
    [0.15, 0.06],
  ],
  // https://www.sony.jp/ls-camera/knowledge/pdf/TechnicalSummary_for_S-Gamut3Cine_S-Gamut3_S-Log3_V1_00.pdf
  "s-gamut3-cine": [
    [0.766, 0.275],
    [0.225, 0.8],
    [0.089, -0.087],
  ],
  // https://www.arri.com/resource/blob/31918/66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf
  "arri-wide-gamut3": [
    [0.684, 0.313],
    [0.221, 0.848],
    [0.0861, -0.102],
  ],
  // https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf
  "davinci-wide-gamut": [
    [0.8, 0.313],
    [0.1682, 0.9877],
    [0.079, -0.1155],
  ],
  // https://pro-av.panasonic.net/jp/cinema_camera_varicam_eva/support/pdf/VARICAM_V-Log_V-Gamut.pdf
  "v-gamut": [
    [0.73, 0.28],
    [0.165, 0.84],
    [0.1, -0.03],
  ],
} as const satisfies Record<string, readonly [XY, XY, XY]>;

export type Gamut = keyof typeof primaries;

export const transpose = ([a, b, c]: Matrix3): Matrix3 => [
  [a[0], b[0], c[0]],
  [a[1], b[1], c[1]],
  [a[2], b[2], c[2]],
];

const cross = ([a, b, c]: RGB, [d, e, f]: RGB): RGB => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

function invert([a, b, c]: Matrix3): Matrix3 {
  const cofactors: Matrix3 = [cross(b, c), cross(c, a), cross(a, b)];
  const determinant = dot(a, cofactors[0]);
  const scale = ([x, y, z]: RGB): RGB => [x / determinant, y / determinant, z / determinant];
  return transpose([scale(cofactors[0]), scale(cofactors[1]), scale(cofactors[2])]);
}

const toXYZ = ([x, y]: XY): RGB => [x / y, 1, (1 - x - y) / y];

function rgbToXYZ(gamut: Gamut): Matrix3 {
  const [red, green, blue] = primaries[gamut];
  const r = toXYZ(red);
  const g = toXYZ(green);
  const b = toXYZ(blue);
  const [a, d, f] = invert(transpose([r, g, b]));
  const white = toXYZ(D65);
  const scale = ([x, y, z]: RGB, row: RGB): RGB => {
    const factor = dot(row, white);
    return [x * factor, y * factor, z * factor];
  };
  return transpose([scale(r, a), scale(g, d), scale(b, f)]);
}

const identity: Matrix3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

/** Linear RGB to linear RGB, in row-major order. All supported whites are D65. */
export function gamutMatrix(from: Gamut, to: Gamut): Matrix3 {
  if (from === to) return identity;
  const [r, g, b] = invert(rgbToXYZ(to));
  const [x, y, z] = transpose(rgbToXYZ(from));
  const row = (rgb: RGB): RGB => [dot(rgb, x), dot(rgb, y), dot(rgb, z)];
  return [row(r), row(g), row(b)];
}
