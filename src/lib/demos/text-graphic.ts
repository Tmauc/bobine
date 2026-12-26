import { black, clip, layer, magenta, rect, white, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { between, ease, noise, out, snap } from "./timing";
import { titled } from "./titles";

/** Bold graphic titles. */

export const graphic: Record<string, Definition> = {
  "text-repeat": define(
    "Huit lignes identiques remplissent l’écran, puis se replient très vite en une seule ligne centrale.",
    [],
    (f) => {
      rect(f.c, magenta);
      const fold = snap(f.t, 0.42, 0.72);
      const shown = Math.min(8, Math.floor(between(f.t, 0, 0.3) * 8 + 1));
      for (let i = 0; i < shown; i++) {
        const y = 72 + i * 63;
        for (const side of [-1, 1])
          write(f.c, "ENCORE", 480 + side * 240 * (1 - fold), y + (330 - y) * fold, {
            size: 72 + 76 * fold,
            color: black,
            stretch: "ultra-expanded",
            width: 470 + 470 * fold,
          });
      }
    },
    { duration: 2.6, poster: 0.38 },
  ),
  "text-ransom": define(
    "Des lettres posées sur des morceaux de papier irréguliers arrivent une par une, par à-coups, comme un collage.",
    [],
    (f) => {
      const papers = ["#ededed", "#f2c22e", "#ea6bb8", "#45cbd6", "#ff6a55"];
      rect(f.c, "#26221f");
      const step = Math.floor(f.time * 8);
      Array.from("DISPARU").forEach((letter, i) => {
        if (step < i * 2 + 1) return;
        const jolt = step - i * 2 < 3 ? noise(step + i) - 0.5 : 0;
        layer(f.c, () => {
          f.c.translate(138 + i * 114, 270 + 40 * (noise(i + 2) - 0.5));
          f.c.rotate((noise(i + 11) - 0.5) * 0.32 + jolt * 0.3);
          const w = 104 + 14 * noise(i);
          const h = 148 + 34 * noise(i + 5);
          f.c.fillStyle = papers[(i * 2) % papers.length] ?? white;
          f.c.beginPath();
          f.c.moveTo(-w / 2, -h / 2 + 7);
          f.c.lineTo(w / 2 - 6, -h / 2);
          f.c.lineTo(w / 2, h / 2 - 8);
          f.c.lineTo(-w / 2 + 5, h / 2);
          f.c.fill();
          const face = (["display", "serif", "text"] as const)[i % 3];
          write(f.c, letter, 0, 40, { size: 112, color: black, face, weight: 700 });
        });
      });
    },
    { duration: 3, poster: 0.85 },
  ),
  "text-banner": titled(
    "Un ruban incliné s’ouvre depuis un trait fin, affiche un nom, puis se referme.",
    "river",
    { look: [0.45, 0.4] },
    (f) => {
      const open = out(f.t, 0.22, 0.42) - ease(f.t, 0.86, 0.97);
      const drawn = out(f.t, 0.05, 0.24) - ease(f.t, 0.95, 1);
      layer(f.c, () => {
        f.c.translate(480, 420);
        f.c.rotate(-0.055);
        const height = 6 + 98 * open;
        clip(f.c, -330 * drawn, -height / 2, 660 * drawn, height, () => {
          rect(f.c, yellow, -400, -60, 800, 120);
          write(f.c, "La rivière, au matin", 0, 20, { size: 56, color: black });
        });
      });
    },
    { poster: 0.6 },
  ),
  "text-kinetic": titled(
    "Les mots apparaissent un par un à des endroits différents du cadre, avec des tailles différentes.",
    "sunset",
    { look: [0.5, 0.4] },
    (f) => {
      f.fx({ exposure: 0.55 });
      const words = [
        ["Tiens", 210, 150, 104],
        ["bon", 760, 250, 150],
        ["ne", 170, 330, 66],
        ["regarde", 330, 450, 92],
        ["pas", 668, 396, 74],
        ["en bas", 742, 505, 100],
      ] as const;
      words.forEach(([text, x, y, size], i) => {
        const start = 0.04 + i * 0.13;
        if (f.t < start) return;
        const land = out(f.t, start, start + 0.1);
        write(f.c, text, x, y + 22 * (1 - land), { size, color: i === 1 ? yellow : white });
      });
    },
    { poster: 0.8 },
  ),
};
