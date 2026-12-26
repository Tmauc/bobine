import { define, type Definition } from "./model";
import { decay, ease, snap, wobble } from "./timing";

/** The frame itself moves, shakes, blurs or changes exposure. */

export const cameraMoves: Record<string, Definition> = {
  "image-shake": define(
    "Un choc : éclair blanc, onde qui déforme le décor, cadre qui penche et tremble, puis tout se stabilise.",
    ["pagoda"],
    (f) => {
      f.shot("pagoda", { zoom: 1.12, look: [0.5, 0.45] });
      const force = decay(f.t, 0.25, 0.8) * f.strength;
      if (f.t < 0.25) return;
      const time = f.time * 17;
      f.fx({
        offset: [wobble(time) * 0.045 * force, wobble(time, 4) * 0.06 * force],
        angle: (0.09 + wobble(time, 9) * 0.03) * force,
        motion: [wobble(time + 0.5) * 0.05 * force, wobble(time + 0.5, 4) * 0.05 * force],
        wave: [ease(f.t, 0.25, 0.7) * 1.3, 0.14],
        waveAmount: 0.09 * force,
        exposure: 1 + decay(f.t, 0.25, 0.4) * 1.6,
        fringe: force,
      });
    },
    { duration: 2.8, poster: 0.38 },
  ),
  "image-shockwave": define(
    "Une onde circulaire part du centre et déforme le décor sur son passage, avec une légère frange colorée.",
    ["towers"],
    (f) => {
      f.shot("towers", { zoom: 1.05, look: [0.4, 0.45] });
      const reach = ease(f.t, 0.15, 0.85);
      if (reach <= 0 || reach >= 1) return;
      f.fx({
        wave: [reach * 1.25, 0.13],
        waveAmount: 0.1 * (1 - reach * 0.7) * f.strength,
        fringe: 0.8 * (1 - reach),
      });
    },
    { duration: 2.6, poster: 0.45 },
  ),
  "image-focus": define(
    "L’image démarre floue, la lanterne forme une grande tache claire. La mise au point glisse ensuite jusqu’à elle, qui devient nette.",
    ["lantern"],
    (f) => {
      f.shot("lantern", { zoom: 1.3 + 0.06 * f.t, look: [0.62, 0.4] });
      const blur = 1 - snap(f.t, 0.15, 0.7);
      if (blur > 0.004) f.fx({ defocus: 0.075 * blur * f.strength });
    },
    { duration: 3, poster: 0.45 },
  ),
  "image-focus-hit": define(
    "L’image est floue et immobile, puis devient nette d’un coup sur l’impact, avec un léger rebond.",
    ["garden"],
    (f) => {
      const hit = decay(f.t, 0.42, 0.7);
      f.shot("garden", { zoom: 1.05 + 0.06 * hit, look: [0.52, 0.45] });
      const blur = f.t < 0.42 ? 1 : decay(f.t, 0.42, 0.5);
      if (blur > 0.01) f.fx({ defocus: 0.06 * blur * f.strength });
    },
    { duration: 2.6, poster: 0.45 },
  ),
  "image-exposure": define(
    "Le plan démarre presque noir, puis s’éclaire en une seconde et demie jusqu’à son exposition normale.",
    ["dunes"],
    (f) => {
      f.shot("dunes", { zoom: 1.02 + 0.05 * f.t });
      const dark = 1 - ease(f.t, 0.08, 0.6);
      if (dark > 0) f.fx({ exposure: 1 - 0.92 * dark, gamma: Array(3).fill(1 - 0.5 * dark) });
    },
    { duration: 3, poster: 0.4 },
  ),
  "image-push": define(
    "Le cadre se rapproche du faon très lentement, d’un bout à l’autre du plan, sans jamais s’arrêter.",
    ["fawn"],
    (f) => {
      f.shot("fawn", { zoom: 1 + 0.42 * f.t * f.strength, look: [0.54, 0.32] });
    },
    { duration: 5, poster: 0.6 },
  ),
  "image-punch": define(
    "Sur l’impact, le cadre se resserre très vite sur le sujet, puis continue d’avancer lentement.",
    ["sunset"],
    (f) => {
      const hit = snap(f.t, 0.16, 0.38);
      f.shot("sunset", { zoom: 1 + hit * 0.62 + 0.06 * f.t, look: [0.58, 0.42] });
      const speed = hit * (1 - hit) * 4;
      if (speed > 0.02) f.fx({ radial: 0.35 * speed * f.strength });
    },
    { duration: 2.8, poster: 0.5 },
  ),
  "image-handheld": define(
    "Le plan est d’abord posé sur trépied, parfaitement stable. Il passe ensuite à la main : le cadre flotte et respire.",
    ["pagoda"],
    (f) => {
      const loose = f.t < 0.42 ? 0 : 1;
      const time = f.time * 1.7;
      f.shot("pagoda", { zoom: loose ? 1.7 : 1.08, look: [0.41, 0.5] });
      if (!loose) return;
      f.fx({
        offset: [wobble(time) * 0.03, wobble(time, 3) * 0.04],
        angle: wobble(time * 0.8, 7) * 0.035,
        motion: [wobble(time * 2, 5) * 0.006, wobble(time * 2, 6) * 0.006],
      });
    },
    { duration: 4.4, poster: 0.7 },
  ),
};
