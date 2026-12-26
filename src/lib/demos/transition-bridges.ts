import { boat, coast } from "./coast";
import { black, circle, rect, yellow } from "./drawing";
import { edit } from "./edit";
import { define, type Definition } from "./model";
import { smear } from "./scenery";
import { ease, noise, out, pulse, wobble } from "./timing";

/** Transitions relying on a third picture, on a passing object or on movement. */

export const bridges: Record<string, Definition> = {
  "transition-blur-in": define(
    "La vidéo s’ouvre sur un filé latéral illisible, qui se fige en une image nette en moins d’une demi-seconde.",
    ["river"],
    (f) => {
      f.shot("river", { zoom: 1.03 + 0.05 * f.t, look: [0.45, 0.4] });
      const rush = 1 - out(f.t, 0, 0.24);
      if (rush > 0.004) f.fx({ motion: [0.8 * rush, 0], offset: [-0.7 * rush, 0] });
    },
    { duration: 2.2, poster: 0.11 },
  ),
  "transition-blur-bridge": define(
    "Un très court plan filmé en vitesse, tout en traînées, sert de passerelle entre deux plans nets.",
    ["river", "train", "towers"],
    (f) => {
      if (f.t > 0.42 && f.t < 0.58) {
        f.shot("train", { at: (f.t - 0.42) * 9, zoom: 1.4 });
        f.fx({ motion: [0.42, 0.03], offset: [(f.t - 0.5) * 2, 0] });
      } else if (f.t < 0.5) f.shot("river", { zoom: 1.03 + 0.05 * f.t, look: [0.45, 0.4] });
      else f.shot("towers", { zoom: 1.03 + 0.05 * f.t, look: [0.3, 0.4] });
    },
    { duration: 2.8, poster: 0.5 },
  ),
  "transition-insert": edit(
    "Un très gros plan de l’eau s’intercale entre deux moments du même plan fixe. Il cache le saut dans le temps.",
    {
      length: 3.9,
      cuts: [
        { shot: "koi", start: 0, look: [0.5, 0.6], push: 0 },
        { shot: "river", start: 1.6, look: [0.35, 0.68], zoom: 2.8 },
        { shot: "koi", start: 2.3, at: 3.2, look: [0.5, 0.6], push: 0 },
      ],
      notes: [{ from: 1.6, to: 2.3, text: "Insert" }],
      poster: 0.5,
    },
  ),
  "transition-tripod": define(
    "Le cadre ne bouge pas. Une masse sombre et floue passe tout près de l’objectif, et à sa sortie les carpes ont changé de place.",
    ["koi"],
    (f) => {
      const x = 960 - ease(f.t, 0.15, 0.85) * (960 + 1160);
      const late = x + 1160 < 960 || x <= 0;
      f.shot("koi", { at: late ? 3.2 + f.t : f.time * 0.4, look: [0.5, 0.4] });
      smear(f, 60 * pulse(f.t, 0.5, 0.36), (c) => {
        rect(c, black, x, -20, 1160, 580);
      });
    },
    { duration: 3, poster: 0.36 },
  ),
  "transition-speed-match": define(
    "Un voilier rouge traverse l’image vers la droite. La coupe tombe en plein élan et un voilier jaune continue dans un autre lieu, même place, même direction, même vitesse.",
    [],
    (f) => {
      const second = f.t >= 0.5;
      coast(f.c, second ? 2 : 0, f.time * 0.3, false);
      boat(f.c, 0.02 + 0.92 * f.t, second ? yellow : undefined, 1.15);
    },
    { duration: 2.8, poster: 0.46 },
  ),
  "transition-liquid": define(
    "Une nappe d’eau et de bulles monte sur l’image, la déforme, puis se dissipe dans le plan suivant.",
    ["lantern", "cliffs"],
    (f) => {
      f.shot(f.t < 0.5 ? "lantern" : "cliffs", { zoom: 1.03 + 0.05 * f.t, look: [0.4, 0.45] });
      const wet = pulse(f.t, 0.5, 0.4);
      if (wet <= 0) return;
      const drift = f.time * 0.5;
      f.fx({
        swirl: 0.5 * wet * Math.sin(f.time * 3),
        wave: [(drift % 1) * 0.9, 0.16],
        waveAmount: 0.09 * wet,
        defocus: 0,
      });
      const { c } = f;
      c.globalAlpha = Math.min(1, wet * 1.08);
      rect(c, "#0e6f86");
      for (let i = 0; i < 46; i++) {
        const rise = (noise(i + 60) + f.time * (0.25 + 0.3 * noise(i))) % 1;
        const r = 6 + 40 * noise(i + 20) ** 2;
        const x = 960 * noise(i + 5) + 16 * wobble(f.time * 2, i);
        circle(c, "#45cbd6", x, 580 - rise * 640, r);
        circle(c, "#0e6f86", x + r * 0.12, 580 - rise * 640 + r * 0.12, r * 0.82);
        circle(c, "#d8f6f8", x - r * 0.4, 580 - rise * 640 - r * 0.4, r * 0.16);
      }
    },
    { duration: 3, poster: 0.3 },
  ),
};
