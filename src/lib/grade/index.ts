/**
 * DOM-independent color transforms, versioned looks and cube export.
 *
 * The pipeline decodes full-range RGB code values, converts linear primaries to Rec.709,
 * applies the look, optionally rolls off highlights, then encodes and clips to SDR.
 * The wheels, white balance, tone mapping and subtractive control are approximations.
 * The default is an identity transform for sRGB input with the neutral look.
 *
 * For DOM use, give the output canvas a CSS-controlled width and height, create a
 * renderer, set a source and call destroy from the controller or React 19 ref cleanup.
 * For canvas sources, call render after changing the source pixels. Video updates
 * follow decoded frames and pause automatically for prefers-reduced-motion. Manual
 * render, look and split updates always remain available.
 *
 * Pass a scope callback to opt into sampled framebuffer readback. The scopes include
 * the split, exclude letterbox bars and represent browser-decoded RGBA8 signals.
 * Cross-origin source media must be served with the appropriate CORS permissions.
 */
export { exportCube } from "./cube";
export { gamutMatrix } from "./gamut";
export type { Gamut } from "./gamut";
export { LOOK_LIMITS, LOOK_PRESETS, parseLook } from "./look";
export type { Look } from "./look";
export type { GradeSource } from "./media-source";
export { createGradeTransform, INPUT_PROFILES } from "./pipeline";
export type { GradeOptions } from "./pipeline";
export { createGradeRenderer } from "./renderer";
export type { GradeRenderer, RendererOptions } from "./renderer-types";
export { createScopePainter } from "./scope-painter";
export type { ScopeCanvases } from "./scope-painter";
export { analyzeScopes, VECTORSCOPE_SKIN_LINE, VECTORSCOPE_TARGETS } from "./scopes";
export type { DensityPlot, ScopeFrame } from "./scopes";
export { readLook, writeLook } from "./storage";
export { decodeTransfer, encodeTransfer } from "./transfer";
export type { DisplayTransfer, Transfer } from "./transfer";
export type { Matrix3, RGB } from "./vector";
