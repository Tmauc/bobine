import type { Look } from "./look";
import type { GradeSource } from "./media-source";
import type { GradeOptions } from "./pipeline";
import type { ScopeFrame } from "./scopes";

export interface RendererOptions extends GradeOptions {
  readonly look?: Look;
  readonly before?: "source" | "neutral";
  readonly onScopes?: (frame: ScopeFrame) => void;
  readonly onError?: (error: unknown) => void;
  readonly onContextChange?: (status: "lost" | "restored") => void;
}

export interface GradeRenderer {
  setSource(source: GradeSource | null): void;
  setLook(look: Look, options?: GradeOptions): void;
  /** Fraction of the image showing the before state, starting from the left. */
  setSplit(position: number): void;
  /** Request a frame and upload current pixels, for example after drawing to the source canvas. */
  render(): void;
  destroy(): void;
}
