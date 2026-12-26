import { black, layer, rect, type Area, type Context } from "./drawing";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import { ease, index, noise, out, snap } from "./timing";

/** The next shot appears inside a shape that grows. */
function reveal(
  description: string,
  [from, fromView]: readonly [ShotName, View?],
  [to, toView]: readonly [ShotName, View?],
  shape: (f: Frame, next: () => void) => void,
  options = {},
): Definition {
  return define(
    description,
    [from, to],
    (f) => {
      const zoom = 1.02 + 0.05 * f.t;
      f.shot(from, { zoom, ...fromView });
      shape(f, () => {
        f.shot(to, { zoom, ...toView });
      });
    },
    { duration: 2.8, poster: 0.5, ...options },
  );
}

function through(f: Frame, areas: readonly Area[], next: () => void) {
  layer(f.c, () => {
    f.c.beginPath();
    for (const area of areas) f.c.rect(...area);
    f.c.clip();
    next();
  });
}

/** Keeps the next shot where the mask is painted. Soft edges come from transparent gradients. */
function masked(f: Frame, next: ShotName, paint: (c: Context) => void) {
  const mask = f.sheet(({ c }) => {
    paint(c);
  });
  const picture = f.sheet((sheet) => {
    sheet.shot(next, { zoom: 1.02 + 0.05 * f.t, look: [0.3, 0.32] });
    sheet.c.globalCompositeOperation = "destination-in";
    sheet.c.drawImage(mask, 0, 0, 960, 540);
  });
  f.c.drawImage(picture, 0, 0, 960, 540);
}
function softDisc(c: Context, x: number, y: number, r: number, core: number) {
  if (r <= 0) return;
  const glow = c.createRadialGradient(x, y, r * core, x, y, r);
  glow.addColorStop(0, "#000000");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = glow;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

export const shapes: Record<string, Definition> = {
  "transition-iris": reveal(
    "Un cercle aux bords doux s’ouvre au centre et laisse entrer le plan suivant jusqu’à remplir l’image.",
    ["fawn"],
    ["dunes"],
    (f) => {
      masked(f, "dunes", (c) => {
        softDisc(c, 480, 250, snap(f.t, 0.1, 0.95) * 860, 0.7);
      });
    },
  ),
  "transition-soft-edge": reveal(
    "Un bord large et très flou, irrégulier comme de l’écume, descend sur l’image et découvre le plan suivant.",
    ["cliffs"],
    ["forest"],
    (f) => {
      const y = ease(f.t, 0.12, 0.88) * 900 - 200;
      masked(f, "forest", (c) => {
        for (let i = 0; i < 48; i++) {
          const row = Math.floor(i / 12);
          const reach = 130 + 90 * noise(i);
          softDisc(c, (i % 12) * 90 - 10, y - row * 170 + 70 * noise(i + 7), reach, 0.25);
        }
        rect(c, "#000000", 0, -900, 960, 700 + y);
      });
    },
  ),
  "transition-rectangle": reveal(
    "Le nouveau plan arrive dans un petit rectangle central, puis saute en trois paliers secs jusqu’au plein écran.",
    ["pagoda", { look: [0.55, 0.45] }],
    ["sunset", { look: [0.55, 0.45] }],
    (f, next) => {
      const size = [0.26, 0.5, 0.74, 1][index((f.t - 0.2) / 0.5, 4)] ?? 0;
      if (f.t < 0.2) return;
      through(f, [[480 - 480 * size, 270 - 270 * size, 960 * size, 540 * size]], next);
    },
  ),
  "transition-cross": reveal(
    "Une bande verticale du nouveau plan s’ouvre, puis une bande horizontale. Elles forment une croix qui s’élargit jusqu’à remplir l’image.",
    ["garden"],
    ["towers", { look: [0.5, 0.45] }],
    (f, next) => {
      const tall = out(f.t, 0.15, 0.4) * 190 + snap(f.t, 0.55, 0.9) * 770;
      const wide = out(f.t, 0.35, 0.6) * 130 + snap(f.t, 0.6, 0.9) * 410;
      through(
        f,
        [
          [480 - tall / 2, 0, tall, 540],
          [0, 270 - wide / 2, f.t < 0.35 ? 0 : 960, wide],
        ],
        next,
      );
    },
  ),
  "transition-bands": reveal(
    "Six bandes verticales du nouveau plan tombent l’une après l’autre, par à-coups, jusqu’à recouvrir tout l’ancien.",
    ["river", { look: [0.45, 0.5] }],
    ["sunset"],
    (f, next) => {
      const areas = [0, 3, 1, 5, 2, 4].map((slot, i): Area => {
        const height = 540 * out(f.t, 0.16 + i * 0.09, 0.32 + i * 0.09);
        return [slot * 160, slot % 2 ? 540 - height : 0, 160, height];
      });
      through(f, areas, next);
    },
  ),
  "transition-shutter": define(
    "Une forme noire au bord flou descend du haut de l’image et la recouvre entièrement.",
    ["dunes"],
    (f) => {
      f.shot("dunes", { zoom: 1.02 + 0.05 * f.t });
      const bottom = ease(f.t, 0.2, 0.92) * 720;
      const { c } = f;
      const shade = c.createLinearGradient(0, bottom - 150, 0, bottom);
      shade.addColorStop(0, black);
      shade.addColorStop(1, "rgba(13,13,13,0)");
      c.fillStyle = shade;
      c.beginPath();
      c.ellipse(480, bottom - 760, 1000, 760, 0, 0, Math.PI * 2);
      c.fill();
    },
    { duration: 3 },
  ),
};
