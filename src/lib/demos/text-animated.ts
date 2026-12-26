import { clip, cyan, rect, red, white, yellow } from "./drawing";
import { measure, write } from "./lettering";
import type { Definition } from "./model";
import { between, decay, ease, out, snap } from "./timing";
import { warped } from "./text-warped";
import { titled } from "./titles";

/** Titles whose letters move, fill or change. */

export const animated: Record<string, Definition> = {
  "text-typewriter": titled(
    "La phrase s’écrit lettre par lettre. Un fin curseur vertical avance au bout du texte et clignote une fois la phrase finie.",
    "forest",
    { zoom: 1.05 },
    (f) => {
      f.fx({ exposure: 0.62 });
      const text = "Tout a commencé ici.";
      const style = { size: 66, align: "left" } as const;
      const count = Math.floor(between(f.t, 0.06, 0.66) * text.length + 1e-6);
      const x = 480 - measure(f.c, text, style) / 2;
      const typed = text.slice(0, count);
      write(f.c, typed, x, 292, style);
      if (count < text.length || Math.floor(f.time * 3) % 2 === 0)
        rect(f.c, yellow, x + measure(f.c, typed, style) + 6, 236, 5, 70);
    },
    { poster: 0.5 },
  ),
  "text-glow": titled(
    "Le titre s’allume sur un plan sombre et diffuse une lueur douce autour des lettres, comme une enseigne la nuit.",
    "city",
    { look: [0.3, 0.4] },
    (f) => {
      f.fx({ exposure: 0.3 });
      // A single flicker: a sign that hesitates longer flashes too fast.
      const flicker = f.t > 0.2 && f.t < 0.24 ? 0.2 : 1;
      const on = f.t < 0.12 ? 0.15 : flicker;
      f.c.globalAlpha = on;
      write(f.c, "Hôtel", 480, 324, { size: 170, color: "#ffd9ef" });
      f.c.globalAlpha = 1;
      f.fx({ glow: 2.1 * on * f.strength, threshold: 0.6, glowTint: [1, 0.3, 0.72] });
    },
  ),
  "text-echo": titled(
    "Le titre se dédouble sur les côtés, change de couleur d’un coup, puis les copies rentrent dans le mot.",
    "junkyard",
    { zoom: 1.08 },
    (f) => {
      f.fx({ exposure: 0.45 });
      const spread = decay(f.t, 0.3, 0.75) * 74;
      const style = { size: 176 };
      if (spread > 0.5) {
        write(f.c, "Écho", 480 - spread, 330, { ...style, color: cyan });
        write(f.c, "Écho", 480 + spread, 330, { ...style, color: red });
      }
      write(f.c, "Écho", 480, 330, { ...style, color: f.t < 0.3 ? white : yellow });
    },
    { poster: 0.38 },
  ),
  "text-outline": titled(
    "Les lettres apparaissent d’abord en simple contour, puis une couleur pleine monte et les remplit.",
    "rocket",
    {},
    (f) => {
      f.fx({ exposure: 0.4 });
      const style = { size: 200, stretch: "semi-expanded" } as const;
      clip(f.c, 0, 0, 960 * out(f.t, 0.02, 0.4), 540, () => {
        write(f.c, "Lancer", 480, 340, { ...style, outline: 5 });
      });
      const height = 230 * snap(f.t, 0.35, 0.8);
      clip(f.c, 0, 390 - height, 960, height, () => {
        write(f.c, "Lancer", 480, 340, { ...style, color: yellow });
      });
    },
    { poster: 0.58 },
  ),
  "text-shuffle": titled(
    "Les lettres du titre apparaissent dans le désordre, à leur place, jusqu’à former le mot complet.",
    "cliffs",
    {},
    (f) => {
      f.fx({ exposure: 0.72 });
      const text = "Horizon";
      const style = { size: 176, align: "left", spacing: 0 } as const;
      let x = 480 - measure(f.c, text, style) / 2;
      [4, 1, 6, 0, 3, 5, 2].forEach((order, i) => {
        const letter = text.charAt(i);
        const start = 0.06 + order * 0.09;
        f.c.globalAlpha = ease(f.t, start, start + 0.08);
        write(f.c, letter, x, 320, style);
        x += measure(f.c, letter, style);
      });
    },
    { poster: 0.42 },
  ),
  ...warped,
};
