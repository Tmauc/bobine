import { black, rect, yellow } from "./drawing";
import { write } from "./lettering";
import { define, type Definition } from "./model";
import { ease, index } from "./timing";
import { titled } from "./titles";

/** Titles laid out around a subject, on a page or on an object. */

export const placed: Record<string, Definition> = {
  "text-around": titled(
    "Trois groupes de mots apparaissent tour à tour autour du visage, sans jamais le couvrir.",
    "portrait",
    { zoom: 1 },
    (f) => {
      f.fx({ exposure: 0.8 });
      if (f.t > 0.1) write(f.c, "il a", 130, 170, { size: 84 });
      if (f.t > 0.32) write(f.c, "tout", 822, 280, { size: 100, color: yellow });
      if (f.t > 0.54) write(f.c, "vu", 130, 420, { size: 122 });
    },
  ),
  "text-end-card": titled(
    "Un remerciement s’affiche dans le ciel vide du dernier plan, puis s’efface avec l’image.",
    "dunes",
    {},
    (f) => {
      f.c.globalAlpha = ease(f.t, 0.12, 0.35);
      write(f.c, "Merci d’avoir regardé", 640, 120, { size: 47 });
      f.c.globalAlpha = ease(f.t, 0.72, 0.98);
      rect(f.c, black);
    },
    { duration: 4, poster: 0.55 },
  ),
  "text-credits": titled(
    "Le titre occupe le centre comme sur une affiche. Deux petits blocs de noms s’alignent en bas, de chaque côté.",
    "house",
    { look: [0.41, 0.5] },
    (f) => {
      f.fx({ exposure: 0.42 });
      write(f.c, "La dernière lampe", 480, 270, { size: 88 });
      f.c.globalAlpha = ease(f.t, 0.3, 0.55);
      const small = { size: 25, face: "text", weight: 600 } as const;
      write(f.c, "Un film de", 60, 452, { ...small, align: "left", color: "#ababab" });
      write(f.c, "Camille Ardent", 60, 488, { ...small, align: "left" });
      write(f.c, "Musique", 900, 452, { ...small, align: "right", color: "#ababab" });
      write(f.c, "Noé Valmier", 900, 488, { ...small, align: "right" });
    },
  ),
  "text-editorial": define(
    "Un bloc de titre sur trois lignes, aligné à gauche, reste immobile pendant que les plans défilent vite derrière.",
    ["bridge", "city", "rope", "junkyard", "dunes", "robot"],
    (f) => {
      const shots = ["bridge", "city", "rope", "junkyard", "dunes", "robot"] as const;
      f.shot(shots[index(f.t, 6)] ?? "bridge", { zoom: 1.04, look: [0.5, 0.4] });
      f.fx({ exposure: 0.58 });
      const style = { size: 100, align: "left", stretch: "condensed" } as const;
      write(f.c, "Carnet", 52, 296, style);
      write(f.c, "de route", 52, 386, { ...style, color: yellow });
      write(f.c, "numéro 4", 52, 476, style);
    },
    { duration: 3.6 },
  ),
};
