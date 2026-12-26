import { transpose } from "./gamut";
import type { PreparedGrade } from "./pipeline";
import { fragmentShader, transferId, vertexShader } from "./shader";

function compile(gl: WebGL2RenderingContext, type: number, code: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Cannot allocate grade shader");
  gl.shaderSource(shader, code);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS) === true) return shader;
  const message = gl.getShaderInfoLog(shader);
  gl.deleteShader(shader);
  throw new Error(message ?? "Cannot compile grade shader");
}

export function linkGrade(gl: WebGL2RenderingContext): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error("Cannot allocate grade program");
  const shaders: WebGLShader[] = [];
  try {
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertexShader));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
    for (const shader of shaders) gl.attachShader(program, shader);
    if (gl.getProgramParameter(program, gl.LINK_STATUS) !== true) {
      throw new Error(gl.getProgramInfoLog(program) ?? "Cannot link grade program");
    }
    for (const shader of shaders) gl.detachShader(program, shader);
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  } finally {
    for (const shader of shaders) gl.deleteShader(shader);
  }
}

export function gradeUniforms(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const uniform = (name: string) => gl.getUniformLocation(program, `u${name}`);
  const input = uniform("Input");
  const output = uniform("Output");
  const gamut = uniform("Gamut");
  const shoulder = uniform("Shoulder");
  const rawBefore = uniform("RawBefore");
  const split = uniform("Split");
  const lift = uniform("Lift");
  const gamma = uniform("Gamma");
  const gain = uniform("Gain");
  const offset = uniform("Offset");
  const balance = uniform("Balance");
  const contrast = uniform("Contrast");
  const pivot = uniform("Pivot");
  const saturation = uniform("Saturation");
  const subtractive = uniform("Subtractive");
  return ({ look, ...grade }: PreparedGrade, position: number, raw: boolean): void => {
    gl.uniform1i(input, transferId(grade.inputTransfer));
    gl.uniform1i(output, transferId(grade.outputTransfer));
    gl.uniformMatrix3fv(gamut, false, transpose(grade.matrix).flat());
    gl.uniform1i(shoulder, Number(grade.shoulder));
    gl.uniform1i(rawBefore, Number(raw));
    gl.uniform1f(split, position);
    gl.uniform3fv(lift, look.lift);
    gl.uniform3fv(gamma, look.gamma);
    gl.uniform3fv(gain, look.gain);
    gl.uniform3fv(offset, look.offset);
    gl.uniform3fv(balance, grade.whiteBalance);
    gl.uniform1f(contrast, look.contrast);
    gl.uniform1f(pivot, look.pivot);
    gl.uniform1f(saturation, look.saturation);
    gl.uniform1f(subtractive, look.subtractiveSaturation);
  };
}
