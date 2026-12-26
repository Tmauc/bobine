import { black, clip, full, layer, rect, unit, type Area, type Context } from "./drawing";
import { filter, type Effect } from "./fx";
import type { Recolor } from "./fx-cube";
import { shots, type Film, type ShotName } from "./media";
import { paintScope, type ScopeOptions } from "./measure";
import { drawShot, type View } from "./shot";
import type { Sound } from "./timeline";

export type { View };
export interface Frame {
  readonly c: Context;
  /** Position from 0 to 1. */
  readonly t: number;
  /** Same position in seconds of a demo at its normal duration. */
  readonly time: number;
  readonly strength: number;
  shot(name: ShotName, view?: View): void;
  /** Filters what is already painted. The area limits where the result is shown. */
  fx(effect: Effect, area?: Area): void;
  /** Moves every color of what is already painted, like a cube. */
  recolor(map: Recolor, area?: Area): void;
  /** Measures the painted pixels, or a sheet, and draws the scope in the area. */
  scope(options: ScopeOptions): void;
  /** Paints apart, to reuse the result as a picture. Valid until three other sheets are made. */
  sheet(paint: (frame: Frame) => void): CanvasImageSource;
}
export interface Definition {
  paint: (frame: Frame) => void;
  /** Read by assistive technologies, in French. */
  description: string;
  sources: readonly ShotName[];
  duration: number;
  /** Position of the most telling still picture. */
  poster: number;
  /** What the timeline shows, heard only on request. */
  sounds?: readonly Sound[];
}
export interface Settings {
  duration?: number;
  strength?: number;
}

export function define(
  description: string,
  sources: readonly ShotName[],
  paint: (frame: Frame) => void,
  { duration = 4, poster = 0.5, sounds }: Partial<Definition> = {},
): Definition {
  return { paint, description, sources, duration, poster, sounds };
}

const sheets: HTMLCanvasElement[] = [];
function nextSheet(width: number, height: number) {
  const reused = sheets.length === 4 ? sheets.shift() : undefined;
  const canvas = reused ?? document.createElement("canvas");
  sheets.push(canvas);
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function fit(c: Context) {
  c.setTransform(c.canvas.width / 960, 0, 0, c.canvas.height / 540, 0, 0);
}

type Reel = ReadonlyMap<ShotName, Film>;
function makeFrame(c: Context, now: Pick<Frame, "t" | "time" | "strength">, reel: Reel): Frame {
  function show(picture: CanvasImageSource, area: Area) {
    layer(c, () => {
      fit(c);
      clip(c, ...area, () => {
        c.drawImage(picture, 0, 0, 960, 540);
      });
    });
  }
  return {
    c,
    ...now,
    shot(name, view = {}) {
      const film = reel.get(name);
      if (!film) throw new Error(`Undeclared shot: ${name}`);
      drawShot(c, film, view);
    },
    fx(effect, area = full) {
      show(filter(c.canvas, effect), area);
    },
    recolor(map, area = full) {
      show(filter(c.canvas, {}, map), area);
    },
    scope(options) {
      paintScope(c, options);
    },
    sheet(paint) {
      const canvas = nextSheet(c.canvas.width, c.canvas.height);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas 2D is unavailable");
      fit(context);
      paint(makeFrame(context, now, reel));
      return canvas;
    },
  };
}

export function createDemo(definition: Definition, reel: Reel, settings: Settings = {}) {
  const { description, poster, paint, sources, sounds = [] } = definition;
  const wanted = settings.duration ?? definition.duration;
  const duration = Number.isFinite(wanted)
    ? Math.min(20, Math.max(1, wanted))
    : definition.duration;
  const strength = unit(settings.strength ?? 1);
  function draw(c: Context, position: number) {
    const t = unit(position);
    layer(c, () => {
      fit(c);
      rect(c, black);
      paint(makeFrame(c, { t, time: t * definition.duration, strength }, reel));
    });
  }
  const media = sources.map((name) => shots[name]);
  return { description, poster, duration, sounds, draw, media };
}
