import { cyan, layer, yellow } from "./drawing";
import { measure, write } from "./lettering";
import type { Definition } from "./model";
import { ease } from "./timing";
import { titled } from "./titles";

/** Letters bent by a noise or by a path. */

const sun = { x: 432, y: 308, r: 156 };
const turnAt = (angle: number) =>
  [sun.x + Math.sin(angle) * sun.r, sun.y - Math.cos(angle) * sun.r] as const;

export const warped: Record<string, Definition> = {
  "text-wave": titled(
    "Un titre droit se met à onduler lentement, comme vu à travers la surface de l’eau. Les lettres restent lisibles et l’image derrière ne bouge pas.",
    "forest",
    { zoom: 1.05 },
    (f) => {
      f.fx({ exposure: 0.55 });
      const title = f.sheet((sheet) => {
        sheet.c.fillStyle = "#000000";
        sheet.c.fillRect(0, 0, 960, 540);
        write(sheet.c, "Sous l’eau", 480, 330, { size: 136, color: cyan });
        const haze = 0.05 * ease(f.t, 0.15, 0.45) * f.strength;
        sheet.fx({ haze, hazeTime: f.time * 0.7, hazeScale: 5 });
      });
      layer(f.c, () => {
        f.c.globalCompositeOperation = "screen";
        f.c.drawImage(title, 0, 0, 960, 540);
      });
    },
    { duration: 4.5, poster: 0.7 },
  ),
  "text-path": titled(
    "Un cercle se trace autour du soleil. La phrase se pose dessus, chaque lettre tournée selon la courbe, puis glisse le long du tracé.",
    "dunes",
    { look: [0.29, 0.33], land: [0.5, 0.45], zoom: 1.5 },
    (f) => {
      const { c, t } = f;
      f.fx({ exposure: 0.74 });
      layer(c, () => {
        c.globalAlpha = 1 - ease(t, 0.34, 0.46);
        c.strokeStyle = cyan;
        c.lineWidth = 4;
        c.beginPath();
        c.arc(sun.x, sun.y, sun.r, -2.6, -2.6 + 4.4 * ease(t, 0.04, 0.26));
        c.stroke();
      });
      const style = { size: 68, align: "left", spacing: 0, color: yellow } as const;
      let angle = -2.1 + 1.15 * ease(t, 0.42, 0.98);
      for (const letter of "Autour du soleil") {
        const step = measure(c, letter, style) / sun.r;
        layer(c, () => {
          c.globalAlpha = ease(t, 0.3, 0.42);
          c.translate(...turnAt(angle + step / 2));
          c.rotate(angle + step / 2);
          write(c, letter, 0, -8, { ...style, align: "center" });
        });
        angle += step;
      }
    },
    { duration: 4.5, poster: 0.72 },
  ),
};
