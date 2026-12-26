import { requireGLResource } from "./gl-resource";
import { analyzeScopes } from "./scopes";
import type { ScopeFrame } from "./scopes";

export interface Viewport {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export function createScopeSampler(gl: WebGL2RenderingContext) {
  const framebuffer = requireGLResource(gl.createFramebuffer(), "scope framebuffer");
  let buffer: WebGLRenderbuffer;
  try {
    buffer = requireGLResource(gl.createRenderbuffer(), "scope buffer");
  } catch (error) {
    gl.deleteFramebuffer(framebuffer);
    throw error;
  }
  let sampleWidth = 0;
  let sampleHeight = 0;
  let pixels = new Uint8Array(0);

  function resize(width: number, height: number): void {
    gl.bindRenderbuffer(gl.RENDERBUFFER, buffer);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, width, height);
    gl.framebufferRenderbuffer(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, buffer);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    if (gl.checkFramebufferStatus(gl.DRAW_FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error("Incomplete scope framebuffer");
    }
    sampleWidth = width;
    sampleHeight = height;
    pixels = new Uint8Array(width * height * 4);
  }

  return {
    read(viewport?: Viewport): ScopeFrame {
      if (!viewport) return analyzeScopes(new Uint8Array(0), 0, 0);
      const { x, y, width, height } = viewport;
      const scale = Math.min(1, 256 / width, 144 / height);
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));

      // Sample the rendered content rectangle, including any visible split, before compositing.
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, framebuffer);
      try {
        if (w !== sampleWidth || h !== sampleHeight) resize(w, h);
        gl.blitFramebuffer(
          x,
          y,
          x + width,
          y + height,
          0,
          0,
          w,
          h,
          gl.COLOR_BUFFER_BIT,
          gl.NEAREST,
        );
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, framebuffer);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      } finally {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      return analyzeScopes(pixels, w, h);
    },
    destroy() {
      gl.deleteFramebuffer(framebuffer);
      gl.deleteRenderbuffer(buffer);
    },
  };
}
