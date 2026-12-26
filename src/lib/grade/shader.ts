import { SHOULDER_START } from "./pipeline";
import { displayGamma, logCurves, srgb } from "./transfer";
import type { Transfer } from "./transfer";
import { LUMA } from "./vector";

const logs = Object.entries(logCurves);
const transfers = ["linear", "srgb", "rec709-gamma24", ...logs.map(([key]) => key)];
export const transferId = (name: Transfer): number => transfers.indexOf(name);

const glsl = (value: number): string => (Number.isInteger(value) ? `${value}.0` : String(value));

export const vertexShader = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export const fragmentShader = `#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
out vec4 pixel;

uniform sampler2D uImage;
uniform int uInput;
uniform int uOutput;
uniform mat3 uGamut;
uniform bool uShoulder;
uniform bool uRawBefore;
uniform float uSplit;
uniform vec3 uLift;
uniform vec3 uGamma;
uniform vec3 uGain;
uniform vec3 uOffset;
uniform vec3 uBalance;
uniform float uContrast;
uniform float uPivot;
uniform float uSaturation;
uniform float uSubtractive;

const vec3 luma = vec3(${LUMA.join(",")});

float decode(float e) {
  if (uInput == 1) {
    return abs(e) <= ${srgb.codeCut} ? e / ${srgb.slope} :
      sign(e) * pow((abs(e) + ${srgb.offset}) / ${srgb.scale}, ${displayGamma});
  }
  if (uInput == 2) return sign(e) * pow(abs(e), ${displayGamma});
  ${logs
    .map(
      ([, curve], i) => `if (uInput == ${i + 3}) {
    return e < ${glsl(curve.codeCut)} ? (e - ${glsl(curve.toe)}) / ${glsl(curve.slope)} :
      (pow(${glsl(curve.base)}, (e - ${glsl(curve.offset)}) / ${glsl(curve.scale)}) - ${glsl(curve.b)}) / ${glsl(curve.a)};
  }`,
    )
    .join("\n")}
  return e;
}

float encode(float v) {
  if (uOutput == 1 && abs(v) <= ${srgb.linearCut}) return v * ${srgb.slope};
  float power = pow(abs(v), ${1 / displayGamma});
  return sign(v) * (uOutput == 1 ? ${srgb.scale} * power - ${srgb.offset} : power);
}

vec3 creative(vec3 rgb) {
  rgb *= uBalance;
  rgb += (1.0 - clamp(rgb, 0.0, 1.0)) * uLift;
  rgb = (rgb + uOffset) * uGain;
  rgb = sign(rgb) * pow(abs(rgb), 1.0 / uGamma);
  rgb = (rgb - uPivot) * uContrast + uPivot;
  float y = dot(rgb, luma);
  rgb = vec3(y) + (rgb - y) * uSaturation;
  float peak = max(rgb.r, max(rgb.g, rgb.b));
  return rgb - (peak - rgb) * uSubtractive;
}

vec3 toneMap(vec3 rgb) {
  float y = dot(rgb, luma);
  if (!uShoulder || y <= ${SHOULDER_START}) return rgb;
  float excess = y - ${SHOULDER_START};
  return rgb * (${SHOULDER_START} + excess / (1.0 + excess / (1.0 - ${SHOULDER_START}))) / y;
}

void main() {
  vec4 source = texture(uImage, uv);
  bool before = uv.x < uSplit;
  if (before && uRawBefore) {
    pixel = source;
    return;
  }
  vec3 rgb = uGamut * vec3(decode(source.r), decode(source.g), decode(source.b));
  rgb = toneMap(before ? rgb : creative(rgb));
  pixel = vec4(clamp(vec3(encode(rgb.r), encode(rgb.g), encode(rgb.b)), 0.0, 1.0), source.a);
}`;
