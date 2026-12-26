import { black, rect, white, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { index, out } from "./timing";
import { titled } from "./titles";

/** Figures that count up or down. */

export const counters: Record<string, Definition> = {
  "text-countdown": titled(
    "Un chiffre énorme descend de quatre à un, en coupe sèche, sous une ligne de titre qui ne bouge pas.",
    "wing",
    {},
    (f) => {
      f.fx({ exposure: 0.5 });
      write(f.c, "Départ dans", 480, 130, { size: 60 });
      write(f.c, String(4 - index(f.t, 4)), 480, 440, { size: 350, color: yellow });
    },
    { duration: 3.2, poster: 0.4 },
  ),
  "text-shot-count": define(
    "Un petit compteur en fraction reste dans le coin et avance d’une unité à chaque changement de plan.",
    ["river", "pagoda", "cliffs", "sunset", "forest"],
    (f) => {
      const shots = ["river", "pagoda", "cliffs", "sunset", "forest"] as const;
      const i = index(f.t, 5);
      f.shot(shots[i] ?? "river", { zoom: 1.03 + 0.04 * f.t, look: [0.45, 0.45] });
      rect(f.c, white, 806, 0, 154, 82);
      write(f.c, `${String(i + 1)}/5`, 883, 58, { size: 54, color: black });
    },
    { duration: 4, poster: 0.5 },
  ),
  "text-number": titled(
    "Un compteur grimpe au centre de l’image, vite au début, puis ralentit avant de s’arrêter sur le résultat.",
    "dunes",
    {},
    (f) => {
      f.fx({ exposure: 0.62 });
      // Five values per second: large digits that change at every picture flash.
      const time = Math.floor(f.time * 5 + 1e-6) / 5;
      const value = Math.round(1284 * out(time, 0.17, 2.65));
      write(f.c, `${value.toLocaleString("fr-FR")} km`, 480, 320, { size: 150 });
    },
  ),
};
