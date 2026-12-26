import { type Area, black, clip, layer, rect, white } from "./drawing";
import { write } from "./lettering";
import type { ShotName } from "./media";
import { define, type Definition } from "./model";
import { ease, index, noise, out, snap } from "./timing";

/** Pictures laid out on a plain background. */

export const plates: Record<string, Definition> = {
  "frame-frieze": define(
    "Plusieurs plans verticaux placés côte à côte défilent vers la gauche, en continu, comme une frise.",
    ["river", "sunset", "dunes", "fawn", "towers", "garden"],
    (f) => {
      const list: readonly (readonly [ShotName, number])[] = [
        ["river", 0.3],
        ["sunset", 0.58],
        ["dunes", 0.3],
        ["fawn", 0.5],
        ["towers", 0.22],
        ["garden", 0.48],
      ];
      rect(f.c, black);
      const loop = list.length * 262;
      for (let i = 0; i < list.length * 2; i++) {
        const entry = list[i % list.length];
        const x = i * 262 - f.t * loop;
        if (!entry || x < -262 || x > 960) continue;
        f.shot(entry[0], { area: [x, 40, 256, 460], look: [entry[1], 0.45], zoom: 1.05 });
      }
    },
    { duration: 7, poster: 0.1 },
  ),
  "frame-rotated": define(
    "Un plan large et son titre pivotent de 90 degrés pour remplir un écran vertical de téléphone.",
    ["cliffs"],
    (f) => {
      const turn = snap(f.t, 0.25, 0.65);
      rect(f.c, "#262626");
      rect(f.c, black, 336, 4, 288, 532);
      clip(f.c, 336, 4, 288, 532, () => {
        f.c.translate(480, 270);
        f.c.rotate((turn * Math.PI) / 2);
        const s = 1 - 0.5 * (1 - turn) - 0.09 * turn;
        f.c.scale(s * 0.98, s * 0.98);
        f.c.translate(-264, -150);
        f.shot("cliffs", { area: [0, 0, 528, 300], zoom: 1.03 });
        write(f.c, "Face à la mer", 264, 176, { size: 58, stretch: "semi-condensed" });
      });
      f.c.strokeStyle = white;
      f.c.lineWidth = 8;
      f.c.beginPath();
      f.c.roundRect(336, 4, 288, 532, 26);
      f.c.stroke();
    },
    { duration: 3.2, poster: 0.85 },
  ),
  "frame-archive": define(
    "Sur un large fond blanc, des images de formats différents se succèdent au centre, comme des tirages d’archives.",
    ["forest", "sunset", "lantern", "dunes"],
    (f) => {
      const items = [
        ["forest", 560, 236],
        ["sunset", 300, 390],
        ["lantern", 380, 380],
        ["dunes", 620, 350],
      ] as const;
      const i = index(f.t / 0.84, 4);
      const [shot, w, h] = items[i] ?? items[0];
      const open = snap(f.t, 0.84, 0.98);
      rect(f.c, "#ececec");
      const width = w + (960 - w) * open;
      const height = h + (540 - h) * open;
      const area: Area = [480 - width / 2, 270 - height / 2, width, height];
      f.shot(shot, { area, look: [shot === "lantern" ? 0.3 : 0.5, 0.45], zoom: 1.04 });
    },
    { duration: 3.8, poster: 0.3 },
  ),
  "frame-collage": define(
    "Des images de formats variés s’empilent en rafale sur un fond sombre, chacune un peu tournée, comme des tirages jetés sur une table.",
    ["forest", "sunset", "river", "towers", "lantern", "dunes", "poppies"],
    (f) => {
      rect(f.c, "#2a2724");
      const list = ["forest", "sunset", "river", "towers", "lantern", "dunes", "poppies"] as const;
      list.forEach((shot, i) => {
        const land = out(f.t, 0.04 + i * 0.11, 0.12 + i * 0.11);
        if (land <= 0) return;
        const w = 300 + 130 * noise(i + 3);
        const h = 210 + 110 * noise(i + 17);
        layer(f.c, () => {
          f.c.translate(250 + 460 * noise(i + 5), 180 + 190 * noise(i + 31));
          f.c.rotate((noise(i + 9) - 0.5) * 0.36);
          f.c.scale(1.25 - 0.25 * land, 1.25 - 0.25 * land);
          rect(f.c, white, -w / 2 - 9, -h / 2 - 9, w + 18, h + 18);
          f.shot(shot, { area: [-w / 2, -h / 2, w, h], zoom: 1.05 });
        });
      });
    },
    { duration: 3.2, poster: 0.95 },
  ),
  "frame-end-freeze": define(
    "La dernière action se fige, rapetisse sur fond noir et laisse la place au nom et aux informations de fin.",
    ["train"],
    (f) => {
      const small = snap(f.t, 0.42, 0.68);
      const w = 960 - 500 * small;
      const h = 540 - 281 * small;
      const area: Area = [56 * small, 140 * small, w, h];
      f.shot("train", { area, at: Math.min(f.t, 0.38) * 4 });
      const show = ease(f.t, 0.68, 0.82);
      if (show <= 0) return;
      f.c.globalAlpha = show;
      write(f.c, "Contre-jour", 560, 244, {
        size: 76,
        align: "left",
        stretch: "expanded",
        width: 360,
      });
      const style = {
        size: 27,
        face: "text",
        weight: 500,
        align: "left",
        color: "#ababab",
      } as const;
      write(f.c, "Un carnet de voyage", 562, 296, style);
      write(f.c, "Tourné au Japon", 562, 334, style);
    },
    { duration: 3.6, poster: 0.95 },
  ),
};
