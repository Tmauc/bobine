import { layer } from "./drawing";
import { define, type Definition } from "./model";
import { ease } from "./timing";

/** Several pictures mixed together. */

export const layers: Record<string, Definition> = {
  "image-double-exposure": define(
    "Une forêt dans la brume apparaît en transparence par-dessus un visage. Les deux images restent lisibles en même temps.",
    ["celia", "forest"],
    (f) => {
      f.shot("celia", { at: f.time * 0.5, look: [0.64, 0.5], zoom: 1.15 });
      f.fx({ saturation: 0.35, contrast: 1.25 });
      f.c.globalCompositeOperation = "screen";
      f.c.globalAlpha = ease(f.t, 0.12, 0.55) * 0.95 * f.strength;
      f.shot("forest", { zoom: 1.35 - 0.15 * f.t, look: [0.6, 0.6] });
    },
    { duration: 4, poster: 0.6 },
  ),
  "image-parallax": define(
    "La caméra glisse sur le côté. Un rocher tout proche défile vite et découvre peu à peu la ville, qui bouge à peine.",
    ["city"],
    (f) => {
      const move = ease(f.t, 0.05, 0.95);
      f.shot("city", { zoom: 1.2, look: [0.5 - 0.12 * move, 0.4] });
      const { c } = f;
      layer(c, () => {
        c.translate(-1150 * move, 0);
        c.fillStyle = "#0b1016";
        c.fill(
          new Path2D(
            "M-100 -20H760Q810 90 770 170Q850 260 812 350Q900 440 880 560H-100ZM1050 560Q1120 470 1230 476Q1330 400 1450 470Q1560 480 1640 560Z",
          ),
        );
      });
      f.fx({ motion: [0.012, 0] });
    },
    { duration: 3.6, poster: 0.45 },
  ),
  "image-prism": define(
    "Une bande floue et dédoublée traverse le cadre, comme un reflet dans un prisme posé devant l’objectif.",
    ["trio"],
    (f) => {
      f.shot("trio", { zoom: 1.04, look: [0.35, 0.45] });
      const y = 560 - ease(f.t, 0.05, 0.95) * 860;
      f.c.globalAlpha = 0.62;
      f.fx({ offset: [0.16, 0.06], defocus: 0.012, exposure: 1.2 }, [0, y, 960, 250]);
      f.fx({ offset: [-0.12, -0.05], fringe: 1.6, exposure: 1.15 }, [0, y + 60, 960, 130]);
    },
    { duration: 3.4, poster: 0.55 },
  ),
  "image-slow-shutter": define(
    "Le même plan en mouvement : net d’abord, puis avec de longues traînées comme si l’obturateur restait ouvert.",
    ["walk"],
    (f) => {
      const amount = ease(f.t, 0.3, 0.45);
      const at = f.time * 0.7;
      f.shot("walk", { at });
      if (amount === 0) return;
      const { c } = f;
      for (let i = 1; i < 12; i++) {
        c.globalAlpha = amount / (i + 1);
        f.shot("walk", { at: Math.max(0, at - i / 24) });
      }
      c.globalAlpha = 1;
      f.fx({ motion: [0.05 * amount * f.strength, 0] });
    },
    { duration: 3.6, poster: 0.7 },
  ),
  "image-accent": define(
    "Un très court plan de lumières floues et colorées claque entre deux scènes, sur l’accent de la musique.",
    ["junkyard", "house", "bridge"],
    (f) => {
      const accent = f.t > 0.47 && f.t < 0.57;
      if (accent) {
        f.shot("house", { zoom: 2.6 + f.t, look: [0.32, 0.62] });
        f.fx({ defocus: 0.1, exposure: 1.9, saturation: 1.9, gain: [1.3, 0.75, 0.6] });
      } else f.shot(f.t < 0.5 ? "junkyard" : "bridge", { zoom: 1.03 + 0.05 * f.t });
    },
    { duration: 2.4, poster: 0.5 },
  ),
};
