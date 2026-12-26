import { halves, tag } from "./before-after";
import { layer, rect, white, type Context } from "./drawing";
import { define, type Definition } from "./model";
import { ease } from "./timing";

/** Treatments that touch one part of the picture and leave the rest alone. */

const inset = [694, 24, 242, 136] as const;
const onCelia = { look: [0.62, 0.45], zoom: 1 } as const;

/** A lamp on the left of the face, with nothing to stop it. */
function spotlight(c: Context) {
  const light = c.createRadialGradient(420, 250, 60, 420, 250, 470);
  light.addColorStop(0, "#000000");
  light.addColorStop(1, "rgba(0,0,0,0)");
  c.globalCompositeOperation = "destination-in";
  c.fillStyle = light;
  c.fillRect(0, 0, 960, 540);
}

export const local: Record<string, Definition> = {
  "image-relight": define(
    "Un visage dans une image sombre. La lumière ajoutée éclaire d’abord aussi les arbres derrière. Un masque blanc sur le sujet et noir sur le fond apparaît en petit : la lumière ne reste que sur la femme, le fond redevient sombre.",
    ["celiaStill"],
    (f) => {
      const { c, t } = f;
      const subject = f.sheet((sheet) => {
        sheet.shot("celiaStill", { ...onCelia, mask: "celiaClose" });
        sheet.c.globalCompositeOperation = "source-atop";
        rect(sheet.c, white);
      });
      const before = f.sheet((sheet) => {
        sheet.shot("celiaStill", onCelia);
        sheet.fx({ exposure: 0.5, contrast: 1.05, saturation: 0.85 });
      });
      const lit = f.sheet((sheet) => {
        sheet.shot("celiaStill", onCelia);
        sheet.fx({ exposure: 1.22, gain: [1.08, 1, 0.88], contrast: 1.08 });
        spotlight(sheet.c);
      });
      const limited = f.sheet((sheet) => {
        sheet.c.drawImage(lit, 0, 0, 960, 540);
        sheet.c.globalCompositeOperation = "destination-in";
        sheet.c.drawImage(subject, 0, 0, 960, 540);
      });
      const masked = ease(t, 0.44, 0.58);
      c.drawImage(before, 0, 0, 960, 540);
      layer(c, () => {
        const power = ease(t, 0.12, 0.3);
        c.globalAlpha = power * (1 - masked);
        c.drawImage(lit, 0, 0, 960, 540);
        c.globalAlpha = power;
        c.drawImage(limited, 0, 0, 960, 540);
      });
      const x = 500 * ease(t, 0.74, 0.88);
      if (x < 1) {
        const lamp = masked > 0 ? "Lumière et masque" : "Lumière seule";
        tag(c, t < 0.12 ? "Avant" : lamp, 0);
      } else halves(c, before, x);
      if (masked === 0) return;
      layer(c, () => {
        c.globalAlpha = masked;
        rect(c, white, inset[0] - 3, inset[1] - 3, inset[2] + 6, inset[3] + 6);
        rect(c, "#000000", ...inset);
        c.drawImage(subject, ...inset);
      });
    },
    { duration: 5.5, poster: 0.92 },
  ),
  "image-haze": define(
    "Un paysage de dunes. L’air se met à onduler au ras de l’horizon, comme au-dessus d’un sol brûlant. Le ciel et le sable proche restent nets. À la fin, l’original immobile revient à gauche.",
    ["dunes"],
    (f) => {
      const { c, t } = f;
      const view = { look: [0.45, 0.52], zoom: 1.7 } as const;
      f.shot("dunes", view);
      const amount = 0.022 * ease(t, 0.12, 0.35) * f.strength;
      f.fx({ haze: amount, hazeTime: f.time * 2.4, hazeScale: 26, hazeBand: [0.46, 0.2] });
      const x = 480 * ease(t, 0.62, 0.76);
      if (x < 1) {
        tag(c, t < 0.12 ? "Avant" : "Heat Haze", 0);
        return;
      }
      const before = f.sheet((sheet) => {
        sheet.shot("dunes", view);
      });
      halves(c, before, x);
    },
    { duration: 5, poster: 0.9 },
  ),
  "image-bend": define(
    "Le décor arrive tordu comme dans un très grand angle, l’escalier et les cadres lumineux se courbent. L’homme devant garde sa forme. Puis le décor se redresse d’un trait.",
    ["portrait"],
    (f) => {
      const view = { look: [0.5, 0.42], zoom: 1 } as const;
      f.shot("portrait", view);
      const bend = (1 - ease(f.t, 0.22, 0.62)) * f.strength;
      f.fx({ bulge: 0.75 * bend, zoom: 1 + 0.1 * bend, center: [0.5, 0.55] });
      f.shot("portrait", { ...view, mask: "portrait" });
    },
    { duration: 3.2, poster: 0.15 },
  ),
};
