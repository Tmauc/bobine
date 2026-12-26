export const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * One pass, several looks. Every camera blur is the same loop: the picture is sampled along the
 * path the frame travels while the shutter is open. Coordinates are mirrored outside the frame.
 */
export const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D uImage;
uniform vec2 uOffset, uMotion, uCenter, uWave;
uniform float uZoom, uRadial, uAngle, uSpin, uSwirl, uSegments, uBulge, uWaveAmount;
uniform float uFringe, uTear, uSeed, uDefocus, uGlow, uThreshold, uRays, uVignette, uGrain;
uniform float uSaturation, uContrast, uExposure, uKeep;
uniform vec3 uGlowTint, uLift, uGamma, uGain, uShadows, uLights;
uniform highp sampler3D uCube;
uniform float uCubeSize, uHaze, uHazeTime, uHazeScale;
uniform vec2 uHazeBand;
const float ASPECT = 16.0 / 9.0;
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 mirrored(vec2 p) { return 1.0 - abs(mod(p, 2.0) - 1.0); }
vec3 pick(vec2 p, float lod) { return textureLod(uImage, mirrored(p), lod).rgb; }

vec2 lens(vec2 p, float s) {
  p = (p - uCenter) * vec2(ASPECT, 1.0);
  float r = length(p);
  float turn = uAngle + uSpin * s + uSwirl * exp(-r * r * 5.0) * (1.0 + 0.16 * s);
  p = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
  if (uSegments > 0.0) {
    float wedge = 6.2831853 / uSegments;
    float a = abs(mod(atan(p.y, p.x), wedge) - wedge * 0.5);
    p = length(p) * vec2(cos(a), sin(a));
  }
  p *= 1.0 + uBulge * r * r;
  p /= uZoom * (1.0 + uRadial * s);
  float ring = (r - uWave.x) / uWave.y;
  p -= normalize(p + 1e-5) * uWaveAmount * ring * exp(-ring * ring * 2.0);
  return p / vec2(ASPECT, 1.0) + uCenter + uOffset + uMotion * s;
}

/** Smooth noise that rises, as Fast Noise does when it warps the picture. */
float cloud(vec2 p) {
  vec2 cell = floor(p), x = p - cell;
  x = x * x * (3.0 - 2.0 * x);
  return mix(mix(hash(cell), hash(cell + vec2(1, 0)), x.x),
    mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), x.x), x.y) - 0.5;
}
vec2 shimmer(vec2 p) {
  float reach = (p.y - uHazeBand.x) / uHazeBand.y;
  vec2 q = p * vec2(ASPECT, 1.0) * uHazeScale + vec2(40.0, 40.0 - uHazeTime);
  return vec2(cloud(q), cloud(q + 17.0)) * uHaze * exp(-reach * reach);
}

vec3 scene(vec2 p) {
  float jitter = hash(gl_FragCoord.xy) - 0.5;
  bool still = uMotion == vec2(0.0) && uRadial == 0.0 && uSpin == 0.0 && uSwirl == 0.0;
  int taps = still ? 1 : 36;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < taps; i++) {
    float s = still ? 0.0 : (float(i) + 0.5 + jitter) / float(taps) - 0.5;
    vec2 q = lens(p, s);
    vec2 split = (q - uCenter) * uFringe * 0.03 + vec2(uTear * 0.022, 0.0);
    vec3 tap = vec3(pick(q + split, 0.0).r, pick(q, 0.0).g, pick(q - split, 0.0).b);
    sum += tap * tap;
  }
  return sqrt(sum / float(taps));
}

vec3 disc(vec2 p, float radius, float lod, float threshold) {
  vec3 sum = vec3(0.0);
  float turn = hash(gl_FragCoord.xy) * 6.2831853;
  for (int i = 0; i < 48; i++) {
    float r = sqrt((float(i) + 0.5) / 48.0) * radius;
    float a = float(i) * 2.3999632 + turn;
    vec3 tap = pick(lens(p, 0.0) + r * vec2(cos(a) / ASPECT, sin(a)), lod);
    sum += tap * tap * smoothstep(threshold, threshold + 0.22, dot(tap, LUMA));
  }
  return sum / 48.0;
}

vec3 beams(vec2 p) {
  vec3 sum = vec3(0.0);
  float jitter = hash(gl_FragCoord.xy);
  for (int i = 0; i < 40; i++) {
    float s = (float(i) + jitter) / 40.0;
    vec3 tap = pick(mix(p, uCenter, s * 0.85), 3.0);
    sum += tap * smoothstep(uThreshold, uThreshold + 0.2, dot(tap, LUMA)) * (1.0 - s);
  }
  return sum / 40.0;
}

vec3 grade(vec3 c) {
  c = pow(max(c * uGain + uLift * (1.0 - c), 0.0), 1.0 / uGamma) * uExposure;
  c = (c - 0.42) * uContrast + 0.42;
  float y = dot(c, LUMA);
  float warm = uKeep * smoothstep(0.1, 0.32, c.r - max(c.g * 0.95, c.b * 1.05));
  float skin = uKeep * smoothstep(0.02, 0.12, c.r - c.b);
  c += uShadows * (1.0 - smoothstep(0.0, 0.62, y)) * (1.0 - skin);
  c += uLights * smoothstep(0.3, 0.95, y);
  y = dot(c, LUMA);
  return mix(vec3(y), c, mix(uSaturation, 1.0, warm));
}

void main() {
  vec2 p = uv;
  if (uTear > 0.0) {
    float band = hash(vec2(floor(p.y * 23.0), uSeed));
    p.x += step(1.0 - uTear * 0.75, band) * (hash(vec2(band, uSeed)) - 0.5) * 0.32 * uTear;
  }
  if (uHaze > 0.0) p += shimmer(p);
  vec3 c = uDefocus > 0.0 ? sqrt(disc(p, uDefocus, 1.0, -1.0)) : scene(p);
  if (uGlow > 0.0) {
    vec3 halo = disc(p, 0.05, 2.5, uThreshold) + disc(p, 0.17, 4.5, uThreshold);
    c = 1.0 - (1.0 - min(c, 1.0)) * exp(-halo * uGlowTint * uGlow);
  }
  if (uRays > 0.0) c += beams(p) * uGlowTint * uRays;
  c = grade(c);
  if (uCubeSize > 0.0)
    c = texture(uCube, (clamp(c, 0.0, 1.0) * (uCubeSize - 1.0) + 0.5) / uCubeSize).rgb;
  vec2 corner = (uv - 0.5) * vec2(1.15, 1.0);
  c *= 1.0 - uVignette * smoothstep(0.22, 0.78, length(corner));
  float speck = hash(floor(gl_FragCoord.xy / 1.5) + uSeed * 61.0) - 0.5;
  c += speck * uGrain * (1.0 - 0.6 * dot(c, LUMA));
  color = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;
