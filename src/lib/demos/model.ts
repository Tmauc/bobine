import { cutouts, type CutoutName } from "./cutouts";
import { black, clip, full, layer, rect, unit, type Area, type Context } from "./drawing";
import { filter, type Effect } from "./fx";
import { pictureAt, shots, type Film, type ShotName } from "./media";
import type { Sound } from "./timeline";

export interface View {
  /** Destination, the whole frame by default. */
  area?: Area;
  /** Seconds inside a clip. */
  at?: number;
  zoom?: number;
  /** Point of the picture to look at, from 0 to 1, kept at the center when the picture allows it. */
  look?: readonly [x: number, y: number];
  /** Where that point lands in the area, from 0 to 1. */
  land?: readonly [x: number, y: number];
  mask?: CutoutName;
}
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

function place(film: Film, view: View) {
  const [x, y, w, h] = view.area ?? full;
  const [lookX, lookY] = view.look ?? [0.5, 0.5];
  const [landX, landY] = view.land ?? [0.5, 0.5];
  const scale = Math.max(w / film.width, h / film.height) * Math.max(1, view.zoom ?? 1);
  const width = film.width * scale;
  const height = film.height * scale;
  const left = Math.min(0, Math.max(w - width, w * landX - width * lookX));
  const top = Math.min(0, Math.max(h - height, h * landY - height * lookY));
  return { x: x + left, y: y + top, width, height, scale };
}

function drawShot(c: Context, film: Film, view: View) {
  const image = pictureAt(film, view.at ?? 0);
  if (!image) return;
  const [x, y, w, h] = view.area ?? full;
  const at = place(film, view);
  clip(c, x, y, w, h, () => {
    c.translate(at.x, at.y);
    if (view.mask) {
      c.save();
      c.scale(at.scale, at.scale);
      const outline = new Path2D(cutouts[view.mask].path);
      c.restore();
      c.scale(at.scale, at.scale);
      c.clip(outline);
      c.scale(1 / at.scale, 1 / at.scale);
    }
    c.drawImage(image, 0, 0, at.width, at.height);
  });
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
  return {
    c,
    ...now,
    shot(name, view = {}) {
      const film = reel.get(name);
      if (!film) throw new Error(`Undeclared shot: ${name}`);
      drawShot(c, film, view);
    },
    fx(effect, area = full) {
      const picture = filter(c.canvas, effect);
      layer(c, () => {
        fit(c);
        clip(c, ...area, () => {
          c.drawImage(picture, 0, 0, 960, 540);
        });
      });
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
export type Demo = ReturnType<typeof createDemo>;
