import { black, layer, rect, white } from "./drawing";
import { edit } from "./edit";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { camera, cameraScreen } from "./scenery";
import { ease, snap } from "./timing";

export const fades: Record<string, Definition> = {
  "transition-fade-out": define(
    "Le dernier plan et son titre s’assombrissent ensemble, doucement, jusqu’au noir complet.",
    ["cliffs"],
    (f) => {
      f.shot("cliffs", { zoom: 1.02 + 0.06 * f.t });
      write(f.c, "Fin", 480, 300, { size: 110, stretch: "expanded" });
      f.c.globalAlpha = ease(f.t, 0.3, 0.9) * f.strength;
      rect(f.c, black);
    },
    { duration: 3.6, poster: 0.5 },
  ),
  "transition-fade-in": define(
    "L’écran est noir, puis le premier plan apparaît doucement et continue de vivre une fois visible.",
    ["rope"],
    (f) => {
      f.shot("rope", { zoom: 1.12 - 0.08 * f.t, look: [0.55, 0.4] });
      f.c.globalAlpha = 1 - ease(f.t, 0.12, 0.7) * f.strength;
      rect(f.c, black);
    },
    { duration: 3.6, poster: 0.45 },
  ),
  "transition-dissolve": define(
    "Sur un cadre fixe, les deux personnages s’effacent en transparence et réapparaissent plus loin dans leur dispute. Le décor, lui, ne bouge pas.",
    ["wide"],
    (f) => {
      const at = 0.1 + f.t * 0.9;
      f.shot("wide", { at });
      f.c.globalAlpha = ease(f.t, 0.34, 0.66);
      f.shot("wide", { at: at + 3.2 });
    },
    { duration: 3, poster: 0.5 },
  ),
  "transition-black-hole": edit(
    "Un écran noir très court sépare deux plans. Le titre reste net et ne bouge pas pendant toute la coupure.",
    {
      length: 3.4,
      cuts: [
        { shot: "forest", start: 0 },
        { start: 1.5 },
        { shot: "city", start: 1.8, look: [0.3, 0.4] },
      ],
      overlay: (f, [, , w, h]) => {
        write(f.c, "Avant l’aube", w / 2, h / 2 + 26, { size: 92, stretch: "expanded" });
      },
      notes: [{ from: 1.5, to: 1.8, text: "Noir, 7 images" }],
      poster: 0.48,
    },
  ),
  "transition-screen": define(
    "L’image est d’abord vue sur l’écran d’un appareil photo. Une coupe franche la montre ensuite plein cadre, au même endroit de l’action.",
    ["forest", "rope"],
    (f) => {
      const zoom = 1 + 0.05 * f.t;
      if (f.t >= 0.5) {
        f.shot("rope", { zoom, look: [0.55, 0.45] });
        return;
      }
      f.shot("forest");
      f.fx({ defocus: 0.03, exposure: 0.75 });
      const push = 1 + 0.1 * snap(f.t, 0, 0.5);
      layer(f.c, () => {
        f.c.translate(480, 251);
        f.c.scale(push, push);
        f.c.translate(-480, -251);
        camera(f.c);
        f.shot("rope", { area: cameraScreen, zoom, look: [0.55, 0.45] });
        f.c.strokeStyle = white;
        f.c.lineWidth = 2;
        f.c.strokeRect(292, 148, 376, 206);
      });
    },
    { duration: 2.8, poster: 0.3 },
  ),
};
