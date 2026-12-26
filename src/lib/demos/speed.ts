import { boat, coast } from "./coast";
import { type Area, black, clip, layer, rect, white, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition, type Frame } from "./model";
import { ease, noise } from "./timing";

const program: Area = [0, 0, 960, 416];

/** Under the picture: playback speed through time, between two limits. */
function speedPanel(
  f: Frame,
  speed: (t: number) => number,
  [low, high]: readonly [number, number],
) {
  const { c } = f;
  const y = (value: number) => 524 - ((value - low) / (high - low)) * 84;
  const x = (t: number) => 210 + 726 * t;
  rect(c, black, 0, 416, 960, 124);
  const curve = new Path2D();
  curve.moveTo(x(0), y(0));
  for (let i = 0; i <= 242; i++) curve.lineTo(x(i / 242), y(speed(i / 242)));
  curve.lineTo(x(1), y(0));
  layer(c, () => {
    c.fillStyle = yellow;
    c.globalAlpha = 0.35;
    c.fill(curve);
    clip(c, 210, 416, 726 * f.t, 124, () => {
      c.globalAlpha = 1;
      c.fill(curve);
    });
  });
  rect(c, "#888888", 210, y(0) - 1, 726, 2);
  const now = `${String(Math.round(speed(f.t) * 100))} %`;
  write(c, now, 16, 498, { size: 50, align: "left", stretch: "condensed" });
  rect(c, white, x(f.t) - 2, 426, 4, 104);
  rect(c, white, x(f.t) - 8, 426, 16, 9);
}

/** Seconds of footage already played, for a speed that varies along the demo. */
function played(speed: (t: number) => number, t: number, duration: number) {
  // Fixed steps: with steps that grow with t, a frozen picture trembles between two frames.
  const step = 1 / 480;
  let sum = 0;
  for (let from = 0; from < t; from += step) {
    const length = Math.min(step, t - from);
    sum += speed(from + length / 2) * length;
  }
  return sum * duration;
}

function retimed(
  description: string,
  duration: number,
  speed: (t: number) => number,
  range: readonly [number, number],
  poster = 0.5,
): Definition {
  return define(
    description,
    ["train"],
    (f) => {
      f.shot("train", { area: program, at: played(speed, f.t, duration), look: [0.5, 0.45] });
      const blur = Math.max(0, Math.abs(speed(f.t)) - 1) * 0.03 * f.strength;
      if (blur > 0) f.fx({ motion: [blur, 0] }, program);
      speedPanel(f, speed, range);
    },
    { duration, poster },
  );
}

const ramp = (t: number) => 0.35 + 2.3 * ease(t, 0.28, 0.46) - 2.3 * ease(t, 0.54, 0.72);

export const demos: Record<string, Definition> = {
  "speed-ramp": retimed(
    "Le bord de mer défile au ralenti par la fenêtre d’un train, le mouvement accélère d’un coup, puis ralentit pour se poser. Sous l’image, la courbe de vitesse monte et redescend en douceur.",
    3.2,
    ramp,
    [0, 2.8],
  ),
  "speed-freeze": retimed(
    "Le paysage défile, l’image se fige net pendant une seconde, puis le mouvement reprend au même endroit. La courbe tombe à zéro pendant l’arrêt.",
    3.6,
    (t) => (t > 0.36 && t < 0.68 ? 0 : 1),
    [0, 1.2],
  ),
  "speed-constant": define(
    "Le même trajet deux fois : en haut à vitesse réelle, en bas deux fois plus vite. En bas, le décor défile plus vite pendant le même temps.",
    ["train"],
    (f) => {
      const rows = [1, 2] as const;
      rows.forEach((speed, i) => {
        const y = i * 271;
        const area: Area = [0, y, 960, 269];
        f.shot("train", { area, at: f.time * speed, look: [0.5, 0.4] });
        rect(f.c, i ? yellow : white, 0, y + 213, i ? 164 : 146, 56);
        const style = { size: 34, align: "left", color: black } as const;
        write(f.c, `${String(speed * 100)} %`, 18, y + 253, style);
      });
    },
    { duration: 1.5, poster: 0.9 },
  ),
  "speed-stutter": define(
    "Le trajet avance par à-coups réguliers : chaque image reste affichée un instant, comme une rafale de photos.",
    ["train"],
    (f) => {
      const hold = 1 / 6;
      const step = Math.floor(f.time / hold + 1e-6);
      f.shot("train", { at: step * hold, zoom: 1.04 + 0.02 * noise(step) });
      const fresh = 1 - (f.time - step * hold) / hold;
      f.c.globalAlpha = 0.22 * fresh ** 3 * f.strength;
      rect(f.c, white);
    },
    { duration: 2.9 },
  ),
  "speed-reverse": retimed(
    "Le paysage défile, puis se rejoue à l’envers jusqu’à la toute première image. La fin retombe sur le début, sans saut.",
    4,
    (t) => (t < 0.5 ? 1 : -1),
    [-1.2, 1.2],
    0.25,
  ),
  "speed-selective": define(
    "Deux voiliers avancent. Le rouge se fige en plein mouvement alors que la mer et le voilier jaune continuent, puis il repart.",
    [],
    (f) => {
      coast(f.c, 1, f.time * 0.6);
      const stop = f.t < 0.3 ? f.t : Math.max(0.3, f.t - 0.42);
      layer(f.c, () => {
        f.c.translate(0, -52);
        boat(f.c, 0.02 + f.t * 0.95, yellow, 0.62);
      });
      boat(f.c, 0.1 + stop * 0.95);
    },
    { duration: 4 },
  ),
};
