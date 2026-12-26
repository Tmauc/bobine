import { layer } from "./drawing";
import { define, type Definition } from "./model";
import { ease } from "./timing";

/** Several pictures mixed together. */

export const layers: Record<string, Definition> = {
  "image-double-exposure": define(
    "Une forêt dans la brume apparaît en transparence par-dessus des tours éclairées la nuit. Les deux images restent lisibles en même temps.",
    ["towers", "forest"],
    (f) => {
      f.shot("towers", { zoom: 1.04 + 0.04 * f.t });
      f.fx({ saturation: 0.35, contrast: 1.15 });
      f.c.globalCompositeOperation = "screen";
      f.c.globalAlpha = ease(f.t, 0.12, 0.55) * 0.8 * f.strength;
      f.shot("forest", { zoom: 1.35 - 0.15 * f.t, look: [0.6, 0.6] });
    },
    { duration: 4, poster: 0.6 },
  ),
  "image-parallax": define(
    "La caméra glisse sur le côté. Un rocher tout proche défile vite et découvre peu à peu la ville, qui bouge à peine.",
    ["towers"],
    (f) => {
      const move = ease(f.t, 0.05, 0.95);
      f.shot("towers", { zoom: 1.2, look: [0.5 - 0.12 * move, 0.4] });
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
    ["lantern"],
    (f) => {
      f.shot("lantern", { zoom: 1.04, look: [0.35, 0.45] });
      const y = 640 - ease(f.t, 0.02, 0.98) * 860;
      const band = f.sheet((sheet) => {
        sheet.shot("lantern", { zoom: 1.04, look: [0.35, 0.45] });
        sheet.fx({ offset: [0.2, 0.07], defocus: 0.014, exposure: 1.25 });
        const edge = sheet.c.createLinearGradient(0, y - 130, 0, y + 130);
        edge.addColorStop(0, "rgba(0,0,0,0)");
        edge.addColorStop(0.35, "rgba(0,0,0,0.8)");
        edge.addColorStop(0.65, "rgba(0,0,0,0.8)");
        edge.addColorStop(1, "rgba(0,0,0,0)");
        sheet.c.globalCompositeOperation = "destination-in";
        sheet.c.fillStyle = edge;
        sheet.c.fillRect(0, 0, 960, 540);
      });
      f.c.drawImage(band, 0, 0, 960, 540);
    },
    { duration: 3.4, poster: 0.55 },
  ),
  "image-slow-shutter": define(
    "Le même plan en mouvement : net d’abord, puis avec de longues traînées comme si l’obturateur restait ouvert.",
    ["train"],
    (f) => {
      const amount = ease(f.t, 0.3, 0.45);
      const at = f.time * 0.7;
      f.shot("train", { at });
      if (amount === 0) return;
      const { c } = f;
      for (let i = 1; i < 12; i++) {
        c.globalAlpha = amount / (i + 1);
        f.shot("train", { at: Math.max(0, at - i / 24) });
      }
      c.globalAlpha = 1;
      f.fx({ motion: [0.05 * amount * f.strength, 0] });
    },
    { duration: 3.6, poster: 0.7 },
  ),
  "image-accent": define(
    "Un très court plan de lumières floues et colorées claque entre deux scènes, sur l’accent de la musique.",
    ["garden", "lantern", "river"],
    (f) => {
      const accent = f.t > 0.47 && f.t < 0.57;
      if (accent) {
        f.shot("lantern", { zoom: 2.6 + f.t, look: [0.66, 0.4] });
        f.fx({ defocus: 0.1, exposure: 1.9, saturation: 1.9, gain: [1.3, 0.75, 0.6] });
      } else f.shot(f.t < 0.5 ? "garden" : "river", { zoom: 1.03 + 0.05 * f.t });
    },
    { duration: 2.4, poster: 0.5 },
  ),
};
