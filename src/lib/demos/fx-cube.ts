import type { RGB } from "../grade/vector";

/** Display-encoded color in, display-encoded color out, each from 0 to 1. */
export type Recolor = (rgb: RGB) => RGB;
export const cubeSize = 33;

let owner: WebGL2RenderingContext | undefined;

/** Samples the transform on a 33-point grid, as a LUT does, and leaves it on texture unit 1. */
export function uploadCube(gl: WebGL2RenderingContext, recolor: Recolor) {
  const last = cubeSize - 1;
  const texels = new Uint8Array(cubeSize ** 3 * 4);
  let at = 0;
  for (let b = 0; b < cubeSize; b++)
    for (let g = 0; g < cubeSize; g++)
      for (let r = 0; r < cubeSize; r++) {
        for (const value of recolor([r / last, g / last, b / last]))
          texels[at++] = Math.round(Math.min(1, Math.max(0, value)) * 255);
        texels[at++] = 255;
      }
  gl.activeTexture(gl.TEXTURE1);
  if (owner !== gl) {
    owner = gl;
    gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R])
      gl.texParameteri(gl.TEXTURE_3D, side, gl.CLAMP_TO_EDGE);
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  const { RGBA, RGBA8, UNSIGNED_BYTE } = gl;
  const size = [cubeSize, cubeSize, cubeSize] as const;
  gl.texImage3D(gl.TEXTURE_3D, 0, RGBA8, ...size, 0, RGBA, UNSIGNED_BYTE, texels);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.activeTexture(gl.TEXTURE0);
}
