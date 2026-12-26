import { clip, layer } from "./drawing";
import { define, type Definition, type Frame } from "./model";
import { hand, reel, smear, tram } from "./scenery";
import { ease, into, noise, out, pulse } from "./timing";

const brisk = { duration: 2.8 };

function crossing(f: Frame, start = 0.2, end = 0.8) {
  return 960 - ease(f.t, start, end) * (960 + 1500);
}

/** Transitions where something passes in front, or burns the picture. */
export const covers: Record<string, Definition> = {
  "transition-occlusion": define(
    "Un tram sombre traverse le cadre tout près de l’objectif. Il cache toute l’image un court instant, la coupe se fait derrière lui et une autre scène apparaît à sa sortie.",
    ["bridge", "junkyard"],
    (f) => {
      const x = crossing(f);
      if (x > -270) f.shot("bridge", { zoom: 1.02 + 0.05 * f.t, look: [0.45, 0.5] });
      else f.shot("junkyard", { zoom: 1.02 + 0.05 * f.t });
      const speed = pulse(f.t, 0.5, 0.36);
      smear(f, 110 * speed, (c) => {
        tram(c, x, 1500, 640);
      });
    },
    { ...brisk, poster: 0.32 },
  ),
  "transition-pass": define(
    "Un tram traverse l’écran. Son bord arrière sert de volet : la nouvelle scène apparaît juste derrière lui, au fil de son passage.",
    ["house", "city"],
    (f) => {
      const x = 960 - ease(f.t, 0.12, 0.88) * (960 + 620);
      f.shot("house", { zoom: 1.03, look: [0.41, 0.5] });
      const edge = x + 560;
      if (edge < 960)
        clip(f.c, edge, 0, 960 - edge, 540, () => {
          f.shot("city", { zoom: 1.04, look: [0.3, 0.4] });
        });
      tram(f.c, x, 620);
    },
    { ...brisk, poster: 0.55 },
  ),
  "transition-hand": define(
    "Une main ouverte avance vers l’objectif jusqu’à couvrir toute l’image. La coupe se fait dans le noir, puis la main se retire sur un autre lieu.",
    ["bridge", "dunes"],
    (f) => {
      const near = f.t < 0.5 ? into(f.t, 0.12, 0.48) : 1 - out(f.t, 0.52, 0.9);
      f.shot(f.t < 0.5 ? "bridge" : "dunes", { zoom: 1.02 + 0.04 * f.t, look: [0.45, 0.5] });
      if (near > 0) hand(f.c, 480, 740 - Math.min(1, near * 3) * 440, 0.7 + near * 11);
    },
    { ...brisk, poster: 0.36 },
  ),
  "transition-leak": define(
    "Un voile orange et rouge entre par le bord, brûle l’image au moment de la coupe, puis se retire et laisse voir le plan suivant.",
    ["trio", "cliffs"],
    (f) => {
      const { c, t, strength } = f;
      f.shot(t < 0.5 ? "trio" : "cliffs", { zoom: 1.02 + 0.05 * t, look: [0.4, 0.4] });
      const power = pulse(t, 0.5, 0.36) * strength;
      layer(c, () => {
        c.globalCompositeOperation = "screen";
        for (const [i, [x, y, r, tint]] of (
          [
            [-0.05, 0.3, 0.75, "255,86,24"],
            [0.18, 0.95, 0.6, "255,170,60"],
            [0.95, 0.1, 0.55, "230,40,30"],
            [0.5, 0.5, 0.8, "255,226,170"],
          ] as const
        ).entries()) {
          const amount = i === 3 ? pulse(t, 0.5, 0.13) : power;
          const left = (x + (t - 0.5) * 0.7) * 960;
          const glow = c.createRadialGradient(left, y * 540, 0, left, y * 540, r * 960);
          glow.addColorStop(0, `rgba(${tint},${Math.min(1, amount * 1.25)})`);
          glow.addColorStop(0.45, `rgba(${tint},${amount * 0.55})`);
          glow.addColorStop(1, `rgba(${tint},0)`);
          c.fillStyle = glow;
          c.fillRect(0, 0, 960, 540);
        }
      });
    },
    { ...brisk, poster: 0.42 },
  ),
  "transition-object": define(
    "Une bobine de film détourée traverse l’écran en tournant, avec du flou. Le plan suivant apparaît derrière elle.",
    ["trio", "junkyard"],
    (f) => {
      const x = -330 + ease(f.t, 0.12, 0.88) * 1620;
      f.shot("trio", { look: [0.4, 0.4] });
      clip(f.c, 0, 0, Math.max(0, x), 540, () => {
        f.shot("junkyard");
      });
      smear(f, pulse(f.t, 0.5, 0.4) * 70, (c) => {
        // Slower than a rolling reel, whose holes would flash.
        reel(c, x, 270, x / 900);
      });
    },
    { duration: 2.6 },
  ),
  "transition-streaks": define(
    "Quelques images de lampes étirées en rayons éclatent entre deux plans.",
    ["house", "rope"],
    (f) => {
      const inside = f.t > 0.44 && f.t < 0.6;
      f.shot(f.t < 0.52 ? "house" : "rope", { zoom: 1.02 + 0.05 * f.t, look: [0.41, 0.5] });
      if (!inside) return;
      const step = Math.floor(f.t * 25);
      f.fx({
        radial: 1.7,
        center: [0.36 + 0.28 * noise(step), 0.45],
        zoom: 1.5,
        glow: 1.5 * f.strength,
        threshold: 0.5,
        glowTint: [1, 0.72, 0.3],
        contrast: 1.7,
        saturation: 1.5,
      });
    },
    { duration: 2.4, poster: 0.48 },
  ),
};
