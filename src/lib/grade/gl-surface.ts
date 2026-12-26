import { gradeUniforms, linkGrade } from "./gl-program";
import { requireGLResource } from "./gl-resource";
import { createScopeSampler } from "./gl-scopes";
import type { Viewport } from "./gl-scopes";
import type { GradeSource, Size } from "./media-source";
import type { PreparedGrade } from "./pipeline";

export function createGradeContext(canvas: HTMLCanvasElement): WebGL2RenderingContext {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
  });
  if (!context) throw new Error("WebGL2 is unavailable");
  return context;
}

function fit(width: number, height: number, [w, h]: Size): Viewport {
  const scale = Math.min(width / w, height / h);
  const fittedWidth = Math.max(1, Math.round(w * scale));
  const fittedHeight = Math.max(1, Math.round(h * scale));
  return {
    x: Math.floor((width - fittedWidth) / 2),
    y: Math.floor((height - fittedHeight) / 2),
    width: fittedWidth,
    height: fittedHeight,
  };
}

export function resizeOutput(canvas: HTMLCanvasElement, dpr: number): void {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(dpr, 2, 1920 / Math.max(1, w), 1080 / Math.max(1, h));
  const width = Math.max(1, Math.round(w * scale));
  const height = Math.max(1, Math.round(h * scale));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
}

export function createGradeSurface(gl: WebGL2RenderingContext, scopes: boolean) {
  const program = linkGrade(gl);
  let texture: WebGLTexture | null = null;
  let sampler: ReturnType<typeof createScopeSampler> | undefined;
  try {
    texture = requireGLResource(gl.createTexture(), "grade source texture");
    if (scopes) sampler = createScopeSampler(gl);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.disable(gl.DITHER);
  } catch (error) {
    sampler?.destroy();
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    throw error;
  }

  const apply = gradeUniforms(gl, program);
  const textureLimit = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE));
  let uploaded: Size = [0, 0];
  return {
    upload(source: GradeSource, size: Size): void {
      const [width, height] = size;
      if (Math.max(width, height) > textureLimit)
        throw new RangeError("Grade source exceeds the GPU texture limit");
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (width === uploaded[0] && height === uploaded[1]) {
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
        if (gl.getError() !== gl.NO_ERROR) throw new Error("Cannot upload grade source texture");
        uploaded = size;
      }
    },
    draw(
      size: Size,
      grade: PreparedGrade,
      split: number,
      rawBefore: boolean,
    ): Viewport | undefined {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!size[0] || !size[1]) return;
      const viewport = fit(gl.drawingBufferWidth, gl.drawingBufferHeight, size);
      gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
      gl.useProgram(program);
      apply(grade, split, rawBefore);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return viewport;
    },
    sampler,
    destroy(): void {
      sampler?.destroy();
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
