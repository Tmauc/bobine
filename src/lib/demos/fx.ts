import { cubeSize, uploadCube, type Recolor } from "./fx-cube";
import { fragment, vertex } from "./fx-shader";

type Vector = readonly number[];
const neutral = {
  offset: [0, 0] as Vector,
  /** Distance travelled while the shutter is open, in frame widths and heights. */
  motion: [0, 0] as Vector,
  center: [0.5, 0.5] as Vector,
  zoom: 1,
  radial: 0,
  angle: 0,
  spin: 0,
  swirl: 0,
  segments: 0,
  bulge: 0,
  /** Radius then width of a travelling ring. */
  wave: [0, 0.1] as Vector,
  waveAmount: 0,
  fringe: 0,
  tear: 0,
  seed: 0,
  /** Air that warps the picture, around a height counted from the bottom, then its reach. */
  haze: 0,
  hazeTime: 0,
  hazeScale: 20,
  hazeBand: [0.5, 10] as Vector,
  defocus: 0,
  glow: 0,
  threshold: 0.7,
  glowTint: [1, 1, 1] as Vector,
  rays: 0,
  vignette: 0,
  grain: 0,
  saturation: 1,
  contrast: 1,
  exposure: 1,
  /** 1 protects warm colors from `saturation` and `shadows`, like a qualifier on skin. */
  keep: 0,
  lift: [0, 0, 0] as Vector,
  gamma: [1, 1, 1] as Vector,
  gain: [1, 1, 1] as Vector,
  shadows: [0, 0, 0] as Vector,
  lights: [0, 0, 0] as Vector,
};
export type Effect = Partial<typeof neutral>;

/** Interpolates an effect from its neutral state, to dose it with the strength or the time. */
export function dose(effect: Effect, amount: number): Effect {
  const blend = (from: number, to: number) => from + (to - from) * amount;
  const mix = (key: keyof typeof neutral, to: number | Vector) => {
    const from = neutral[key];
    if (typeof to === "number") return typeof from === "number" ? blend(from, to) : to;
    return to.map((value, i) => blend(typeof from === "number" ? from : (from[i] ?? 0), value));
  };
  return Object.fromEntries(
    Object.entries(effect).map(([key, to]) => [
      key,
      key in neutral && !["center", "threshold", "seed", "segments", "wave"].includes(key)
        ? mix(key as keyof typeof neutral, to)
        : to,
    ]),
  );
}

function build(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Cannot allocate demo shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(shader) ?? "Cannot compile demo shader");
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program) ?? "Cannot link demo program");
  const uniforms = Object.keys(neutral).map((key) => {
    const name = `u${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    return [key as keyof typeof neutral, gl.getUniformLocation(program, name)] as const;
  });
  gl.useProgram(program);
  gl.uniform1i(gl.getUniformLocation(program, "uCube"), 1);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return { uniforms, cube: gl.getUniformLocation(program, "uCubeSize") };
}

function start() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL2 is unavailable");
  return { canvas, gl, ...build(gl) };
}
let shared: ReturnType<typeof start> | undefined;

/** Filters a canvas through the single WebGL context shared by every demo. */
export function filter(
  source: HTMLCanvasElement,
  effect: Effect,
  recolor?: Recolor,
): CanvasImageSource {
  if (!shared || shared.gl.isContextLost()) shared = start();
  const { canvas, gl, uniforms, cube } = shared;
  if (canvas.width !== source.width || canvas.height !== source.height) {
    canvas.width = source.width;
    canvas.height = source.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.generateMipmap(gl.TEXTURE_2D);
  for (const [key, location] of uniforms) {
    const value = effect[key] ?? neutral[key];
    if (typeof value === "number") gl.uniform1f(location, value);
    else if (value.length === 2) gl.uniform2fv(location, value);
    else gl.uniform3fv(location, value);
  }
  if (recolor) uploadCube(gl, recolor);
  gl.uniform1f(cube, recolor ? cubeSize : 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return canvas;
}
