import { black, rect, white } from "./drawing";
import { measure, write } from "./lettering";
import { define, type Definition } from "./model";
import { index } from "./timing";
import { titled } from "./titles";

/** Labels and cards giving a place, a date or a chapter. */

export const labels: Record<string, Definition> = {
  "text-tags": define(
    "Le nom du lieu reste à la même place, en bas à gauche. Il change d’un coup, exactement sur chaque coupe.",
    ["river", "cliffs", "forest", "pagoda"],
    (f) => {
      const list = [
        ["river", "La rivière"],
        ["cliffs", "La côte"],
        ["forest", "La montagne"],
        ["pagoda", "La pagode"],
      ] as const;
      const [shot, name] = list[index(f.t, 4)] ?? list[0];
      f.shot(shot, { zoom: 1.03 + 0.05 * f.t, look: [0.45, 0.45] });
      const style = { size: 58, align: "left" } as const;
      rect(f.c, white, 0, 446, measure(f.c, name, style) + 64, 94);
      write(f.c, name, 32, 512, { ...style, color: black });
    },
    { duration: 4, poster: 0.35 },
  ),
  "text-corners": define(
    "De petits textes discrets restent aux quatre coins pendant que les plans changent : lieu, date, matériel et signature.",
    ["river", "cliff", "garden"],
    (f) => {
      const shot = (["river", "cliff", "garden"] as const)[index(f.t, 3)] ?? "river";
      f.shot(shot, { zoom: 1.03 + 0.05 * f.t, look: [0.45, 0.4] });
      f.fx({ exposure: 0.82 });
      const style = { size: 27, face: "text", weight: 600 } as const;
      write(f.c, "Carnet de route", 34, 54, { ...style, align: "left" });
      write(f.c, "Avril, 16 h", 926, 54, { ...style, align: "right" });
      write(f.c, "Objectif 35 mm", 34, 510, { ...style, align: "left" });
      write(f.c, "Un film court", 926, 510, { ...style, align: "right" });
    },
    { duration: 3.6 },
  ),
  "text-hook": titled(
    "Une phrase d’accroche reste figée dans une bande noire en haut de l’image, pendant que la scène vit dessous.",
    "train",
    { area: [0, 122, 960, 418], look: [0.4, 0.35] },
    (f) => {
      rect(f.c, black, 0, 0, 960, 122);
      write(f.c, "Je suis parti avec 20 euros", 480, 80, { size: 52 });
    },
    { duration: 3 },
  ),
  "text-card": define(
    "Un écran noir uni affiche un nom de chapitre, moins d’une seconde, entre deux scènes.",
    ["river", "pagoda"],
    (f) => {
      if (f.t < 0.34) f.shot("river", { zoom: 1.03 + 0.05 * f.t, look: [0.45, 0.4] });
      else if (f.t > 0.62) f.shot("pagoda", { zoom: 1.03 + 0.05 * f.t, look: [0.41, 0.5] });
      else write(f.c, "Le retour", 480, 306, { size: 112, stretch: "semi-expanded" });
    },
    { duration: 3, poster: 0.5 },
  ),
};
