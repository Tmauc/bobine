import { cutouts, type CutoutName } from "./cutouts";
import { clip, full, type Area, type Context } from "./drawing";
import { pictureAt, type Film } from "./media";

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

export function drawShot(c: Context, film: Film, view: View) {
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
