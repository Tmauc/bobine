import type { Effect } from "./fx";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import { cuts } from "./transition-cuts";
import { bridges } from "./transition-bridges";
import { covers } from "./transition-covers";
import { fades } from "./transition-fades";
import { shapes } from "./transition-shapes";
import { decay, noise, pulse, snap } from "./timing";
import { rect, white } from "./drawing";

type Take = readonly [shot: ShotName, view?: View];

function takeShot(f: Frame, [shot, view]: Take) {
  f.shot(shot, { ...view, zoom: (view?.zoom ?? 1.02) + 0.05 * f.t, at: f.time });
}

/** A hard cut in the middle, hidden or stressed by a camera effect around it. */
function through(
  description: string,
  from: Take,
  to: Take,
  effect: (t: number, side: -1 | 1, strength: number) => Effect,
  poster = 0.46,
): Definition {
  return define(
    description,
    [from[0], to[0]],
    (f) => {
      const first = f.t < 0.5;
      takeShot(f, first ? from : to);
      if (f.t > 0.15 && f.t < 0.9) f.fx(effect(f.t, first ? -1 : 1, f.strength));
    },
    { duration: 2.6, poster },
  );
}

/** Distance left to travel around the cut: 0, up to `reach` on the cut, then from -`reach` to 0. */
function travel(t: number, side: -1 | 1, start = 0.32, end = 0.68) {
  const position = snap(t, start, end);
  return side < 0 ? position : position - 1;
}

export const demos: Record<string, Definition> = {
  "transition-whip": through(
    "Le pont d’Amsterdam part vers la gauche dans un flou latéral de plus en plus fort. La coupe tombe au plus fort du flou, puis la ville bleue se stabilise.",
    ["bridge", { look: [0.45, 0.4] }],
    ["city", { look: [0.35, 0.4] }],
    (t, side, strength) => ({
      offset: [travel(t, side) * 1.7, 0],
      motion: [pulse(t, 0.5, 0.16) * 0.62 * strength, 0],
    }),
    0.41,
  ),
  "transition-zoom-blur": through(
    "L’image fonce vers le centre avec un flou étiré en rayons, coupe, puis le plan suivant finit le même mouvement et se pose.",
    ["house", { look: [0.41, 0.6] }],
    ["trio", { look: [0.28, 0.4] }],
    (t, side, strength) => ({
      zoom: Math.exp(travel(t, side, 0.3, 0.7) * 1.5),
      radial: pulse(t, 0.5, 0.17) * 1.1 * strength,
    }),
  ),
  "transition-spin": through(
    "Le cadre pivote d’un coup autour de son centre avec un flou de rotation, puis le nouveau plan termine le tour.",
    ["junkyard"],
    ["rope"],
    (t, side, strength) => ({
      angle: travel(t, side, 0.3, 0.7) * 3,
      spin: pulse(t, 0.5, 0.17) * 0.9 * strength,
      zoom: 1 + 0.35 * pulse(t, 0.5, 0.2),
    }),
  ),
  "transition-swirl": through(
    "L’image se tord en tourbillon autour du centre, puis se déroule sur la falaise au coucher du soleil.",
    ["dunes"],
    ["cliffs"],
    (t, side, strength) => ({
      swirl: travel(t, side, 0.2, 0.8) * 9 * strength,
      zoom: 1 + 0.3 * pulse(t, 0.5, 0.3),
    }),
    0.42,
  ),
  "transition-kaleidoscope": through(
    "La vue se replie en facettes miroirs qui tournent, puis s’ouvre sur le plan suivant.",
    ["city", { look: [0.25, 0.4] }],
    ["rope"],
    (t, side) => {
      const inside = Math.abs(t - 0.5) < 0.2;
      return {
        segments: inside ? 8 : 0,
        angle: inside ? (t - 0.5) * 4 : 0,
        zoom: 1 + 0.5 * pulse(t, 0.5, 0.24),
        radial: pulse(t, side < 0 ? 0.3 : 0.7, 0.05) * 0.5,
      };
    },
    0.5,
  ),
  "transition-glitch": through(
    "Des bandes horizontales se décalent et les couleurs rouge et bleue se séparent pendant quelques images sur la coupe.",
    ["portrait"],
    ["junkyard"],
    (t, _side, strength) => {
      const step = Math.floor(t * 34);
      const power = pulse(t, 0.5, 0.15) * (0.55 + 0.45 * noise(step));
      return { tear: power * strength, seed: step, fringe: power * 1.4 };
    },
  ),
  "transition-landing": through(
    "Après la coupe, le plan arrive presque blanc puis redescend vite vers son exposition normale.",
    ["forest"],
    ["dunes"],
    (t, _side, strength) => {
      const burn = decay(t, 0.5, 0.8) * strength;
      return { exposure: 1 + burn * 1.6, lift: [burn * 0.5, burn * 0.47, burn * 0.42], glow: burn };
    },
    0.63,
  ),
  "transition-flash": define(
    "La fin du plan s’éclaire jusqu’au blanc en quelques images. Le blanc tombe sur la coupe et le plan suivant apparaît aussitôt.",
    ["rope", "robot"],
    (f) => {
      const { c, t, strength } = f;
      takeShot(f, t < 0.5 ? ["rope"] : ["robot", { look: [0.45, 0.4] }]);
      const rise = pulse(t, 0.5, 0.09);
      const burn = (t < 0.5 ? rise : decay(t, 0.5, 0.66)) * strength;
      if (burn < 0.005) return;
      f.fx({ exposure: 1 + burn * 2.4, glow: burn * 1.6, threshold: 0.45 });
      c.globalAlpha = Math.min(1, burn ** 1.6);
      rect(c, white);
    },
    { duration: 2.4, poster: 0.45 },
  ),
  ...bridges,
  ...covers,
  ...fades,
  ...shapes,
  ...cuts,
};
