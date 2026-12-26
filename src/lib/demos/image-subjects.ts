import { boat, coast } from "./coast";
import { clip, layer, rect, red, white } from "./drawing";
import { define, type Definition } from "./model";
import { between, decay, ease, index, noise, out, snap } from "./timing";

/** Subjects cut out of their background. */

export const subjects: Record<string, Definition> = {
  "image-clones": define(
    "Le même voilier apparaît trois fois en même temps dans un seul plan fixe. Chaque copie occupe sa propre zone du cadre.",
    [],
    (f) => {
      coast(f.c, 3, f.time * 0.3);
      const zones = [0, 1, 2].filter((i) => f.t > 0.12 + i * 0.2);
      for (const i of zones) {
        const appear = out(f.t, 0.12 + i * 0.2, 0.32 + i * 0.2);
        layer(f.c, () => {
          f.c.globalAlpha = appear;
          boat(f.c, 0.08 + i * 0.4 + 0.05 * f.t, red);
          f.c.setLineDash([12, 10]);
          f.c.strokeStyle = white;
          f.c.lineWidth = 4;
          f.c.globalAlpha = 1 - between(f.t, 0.8, 0.92);
          if (i > 0) f.c.strokeRect(i * 320 - 2, -10, 0, 560);
        });
      }
    },
    { duration: 3.6, poster: 0.75 },
  ),
  "image-backgrounds": define(
    "Une femme détourée reste au premier plan tandis que quatre fonds défilent en coupes franches derrière elle.",
    ["bridge", "dunes", "forest", "cliffs"],
    (f) => {
      const scene = index(f.t, 5);
      const view = { zoom: 1.55 + 0.05 * f.t, look: [0.535, 0.36], land: [0.52, 0.52] } as const;
      const back = (["bridge", "dunes", "forest", "cliffs", "bridge"] as const)[scene] ?? "bridge";
      f.shot(back, back === "bridge" ? view : { zoom: 1.1 + 0.05 * f.t });
      if (back !== "bridge") f.shot("bridge", { ...view, mask: "celia" });
    },
    { duration: 3.2, poster: 0.3 },
  ),
  "image-sandwich": define(
    "Un rectangle s’ouvre entre le fond et la femme détourée. La nouvelle scène grandit derrière elle, puis prend tout l’écran.",
    ["bridge", "cliffs"],
    (f) => {
      const view = { zoom: 1.5, look: [0.535, 0.36], land: [0.52, 0.52] } as const;
      f.shot("bridge", view);
      const open = 0.56 * out(f.t, 0.15, 0.42) + 0.44 * snap(f.t, 0.55, 0.78);
      if (open <= 0) return;
      clip(f.c, 480 - 480 * open, 270 - 270 * open, 960 * open, 540 * open, () => {
        f.shot("cliffs", { zoom: 1.04 });
      });
      const leave = snap(f.t, 0.68, 0.95);
      layer(f.c, () => {
        f.c.translate(0, leave * 620);
        f.shot("bridge", { ...view, mask: "celia" });
      });
    },
    { duration: 3.2, poster: 0.48 },
  ),
  "image-overflow": define(
    "L’écran est partagé en deux. Le bras de la femme dépasse de sa moitié et recouvre l’image voisine.",
    ["bridge", "forest"],
    (f) => {
      const slide = 1 - out(f.t, 0.08, 0.35);
      const view = { zoom: 1.35, look: [0.5, 0.36], land: [0.62 + slide * 0.2, 0.5] } as const;
      f.shot("forest", { area: [0, 0, 478, 540], look: [0.7, 0.5] });
      clip(f.c, 482, 0, 478, 540, () => {
        f.shot("bridge", view);
      });
      const over = 482 - 400 * ease(f.t, 0.4, 0.62);
      clip(f.c, over, 0, 960 - over, 540, () => {
        f.shot("bridge", { ...view, mask: "celia" });
      });
    },
    { duration: 3, poster: 0.75 },
  ),
  "image-embers": define(
    "Un anneau lumineux se dessine en cercle derrière la femme et projette des étincelles qui tournent.",
    ["bridge"],
    (f) => {
      const view = { zoom: 1.35, look: [0.535, 0.34], land: [0.5, 0.52] } as const;
      f.shot("bridge", view);
      f.fx({ exposure: 0.42, gain: [0.8, 0.85, 1.1], saturation: 0.7 });
      const { c } = f;
      const turn = ease(f.t, 0.1, 0.6) * Math.PI * 2;
      layer(c, () => {
        c.globalCompositeOperation = "lighter";
        c.strokeStyle = "#ff9d3c";
        c.lineWidth = 9;
        c.beginPath();
        c.arc(480, 250, 210, -1.6, -1.6 + turn);
        c.stroke();
        for (let i = 0; i < 170; i++) {
          const a = noise(i) * Math.PI * 2;
          if (a > turn) continue;
          const life = (noise(i + 300) + f.time * 0.9) % 1;
          const r = 205 + life * 95;
          const angle = a - 1.6 + life * 0.6;
          c.globalAlpha = 1 - life;
          const size = 2 + 4 * noise(i + 90);
          rect(c, "#ffc46b", 480 + Math.cos(angle) * r, 250 + Math.sin(angle) * r, size, size);
        }
      });
      f.fx({ glow: 1.2, threshold: 0.55, glowTint: [1, 0.6, 0.25] });
      const front = f.sheet((sheet) => {
        sheet.shot("bridge", { ...view, mask: "celia" });
        sheet.c.globalCompositeOperation = "source-atop";
        rect(sheet.c, `rgba(10,12,24,${0.5 - 0.1 * decay(f.t, 0.6, 1)})`);
      });
      c.drawImage(front, 0, 0, 960, 540);
    },
    { duration: 3.4, poster: 0.7 },
  ),
  "image-silhouette": define(
    "Une femme détourée, assombrie jusqu’à la silhouette, se détache devant un coucher de soleil très flou qui remplace le décor d’origine.",
    ["cliffs", "bridge"],
    (f) => {
      f.shot("cliffs", { zoom: 1.5 + 0.1 * f.t, look: [0.4, 0.5] });
      f.fx({ defocus: 0.06, saturation: 1.4, exposure: 1.2 });
      const dark = f.sheet((sheet) => {
        const land = [0.62 - 0.2 * ease(f.t), 0.52] as const;
        sheet.shot("bridge", { zoom: 1.6, look: [0.535, 0.36], land, mask: "celia" });
        sheet.c.globalCompositeOperation = "source-atop";
        rect(sheet.c, "rgba(16,8,10,0.86)");
      });
      f.c.drawImage(dark, 0, 0, 960, 540);
    },
    { duration: 3.4, poster: 0.6 },
  ),
};
