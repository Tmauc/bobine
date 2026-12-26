import { boat, coast } from "./coast";
import { center, clip, layer, type Frame } from "./drawing";

export function shot(f: Frame, scene = 0, time = f.t, zoom = 1) {
  const { c, images } = f;
  const image = images[scene % images.length];
  layer(c, () => {
    center(c, zoom);
    if (!image) {
      coast(c, scene, time);
      boat(c, time);
      return;
    }
    const scale = Math.max(960 / image.naturalWidth, 540 / image.naturalHeight) * 1.07;
    const w = image.naturalWidth * scale,
      h = image.naturalHeight * scale;
    c.drawImage(image, (960 - w) / 2 + (time - 0.5) * 60, (540 - h) / 2, w, h);
  });
}

export function panel(
  f: Frame,
  scene: number,
  x: number,
  y: number,
  w: number,
  h: number,
  time = f.t,
) {
  const { c } = f;
  clip(c, x, y, w, h, () => {
    const s = Math.max(w / 960, h / 540);
    c.translate(x + w / 2, y + h / 2);
    c.scale(s, s);
    c.translate(-480, -270);
    shot(f, scene, time);
  });
}
