export type RGB = readonly [number, number, number];
export type Matrix3 = readonly [RGB, RGB, RGB];

// Rec.709 luma coefficients. https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en
export const LUMA: RGB = [0.2126, 0.7152, 0.0722];

export const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, value));

export const mapRGB = ([r, g, b]: RGB, map: (value: number, channel: 0 | 1 | 2) => number): RGB => [
  map(r, 0),
  map(g, 1),
  map(b, 2),
];

export const dot = ([r, g, b]: RGB, [x, y, z]: RGB): number => r * x + g * y + b * z;

export const transform = ([r, g, b]: Matrix3, rgb: RGB): RGB => [
  dot(r, rgb),
  dot(g, rgb),
  dot(b, rgb),
];
