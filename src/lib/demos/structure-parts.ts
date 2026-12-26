import { edit } from "./edit";
import { write } from "./lettering";
import type { Definition } from "./model";
import { music, run, take, voice } from "./shots-kit";

/** Sequences made of titled or repeated parts. */

export const parts: Record<string, Definition> = {
  "structure-chapters": edit(
    "Un écran noir titré précède trois plans fixes courts. Le même motif se répète pour le chapitre suivant.",
    {
      length: 6,
      cuts: [
        { start: 0 },
        ...run(["bridge", "robot", "wide"], 0.75, 0.75),
        { start: 3 },
        ...run(["house", "trio", "doorway"], 3.75, 0.75),
      ],
      overlay: (f, [, , w, h], cut) => {
        const text = cut === 0 ? "Le pont" : cut === 4 ? "La maison" : "";
        if (text) write(f.c, text, w / 2, h / 2 + 28, { size: 96, stretch: "semi-expanded" });
      },
      notes: [
        { from: 0, to: 0.75, text: "Titre" },
        { from: 3, to: 3.75, text: "Titre" },
      ],
      poster: 0.06,
    },
  ),
  "structure-teaser": edit(
    "Un plan large titré, quelques plans plus proches, puis un plan large de sortie. Tout tient en quelques secondes.",
    {
      length: 6,
      cuts: [
        take("city", 0),
        ...run(["robot", "junkyard", "portrait"], 1.6, 0.9),
        take("dunes", 4.3),
      ],
      sounds: [music(0, 6)],
      overlay: (f, area, cut) => {
        if (cut > 0) return;
        f.fx({ exposure: 0.6 }, area);
        const [, , w, h] = area;
        write(f.c, "La dernière ville", w / 2, h / 2 + 24, { size: 82 });
      },
      poster: 0.15,
    },
  ),
  "structure-bridge-line": edit(
    "La même phrase reste affichée, immobile, pendant que quatre plans changent derrière elle.",
    {
      length: 4.8,
      cuts: run(["forest", "city", "junkyard", "cliffs"], 0, 1.2),
      overlay: (f, area) => {
        f.fx({ exposure: 0.6 }, area);
        const [, , w, h] = area;
        write(f.c, "On est partis sans plan", w / 2, h / 2 + 22, { size: 68 });
      },
      notes: [{ from: 0, to: 4.8, text: "Un seul titre sur quatre plans" }],
      poster: 0.4,
    },
  ),
  "structure-analysis": edit(
    "L’extrait passe d’abord en entier. Il est ensuite repris, avec un arrêt sur image et un retour en arrière commentés.",
    {
      length: 7.4,
      cuts: [
        take("walk", 0, { push: 0 }),
        take("walk", 2.8, { at: 0.8, push: 0 }),
        take("walk", 3.6, { at: 1.6, push: 0, hold: true }),
        ...[1.4, 1.25, 1.1, 0.95, 0.8].map((at, i) =>
          take("walk", 4.7 + i * 0.12, { at, push: 0, hold: true }),
        ),
        take("walk", 5.3, { at: 0.8, push: 0 }),
      ],
      sounds: [voice(2.9, 7.2)],
      notes: [
        { from: 0, to: 2.8, text: "Extrait entier" },
        { from: 3.6, to: 4.7, text: "Arrêt" },
        { from: 4.7, to: 5.3, text: "Retour" },
      ],
      poster: 0.2,
    },
  ),
  "structure-grid-then-full": edit(
    "Quatre plans apparaissent ensemble en grille, puis chacun revient seul en plein écran.",
    {
      length: 5.6,
      cuts: [{ start: 0 }, ...run(["bridge", "rope", "dunes", "city"], 1.6, 1)],
      overlay: (f, [, , w, h], cut) => {
        if (cut > 0) return;
        (["bridge", "rope", "dunes", "city"] as const).forEach((shot, i) => {
          const area = [
            (i % 2) * (w / 2 + 2),
            (i > 1 ? 1 : 0) * (h / 2 + 2),
            w / 2 - 2,
            h / 2 - 2,
          ] as const;
          f.shot(shot, { ...take(shot, 0), area });
        });
      },
      notes: [{ from: 0, to: 1.6, text: "Tous ensemble" }],
      poster: 0.15,
    },
  ),
  "structure-adjustment": edit(
    "Un seul calque posé au-dessus de la timeline modifie tous les plans d’un coup. Quand il s’active, chaque plan reçoit le même traitement.",
    {
      length: 5.4,
      cuts: run(["bridge", "junkyard", "robot", "rope", "bridge", "junkyard"], 0, 0.9),
      overlay: (f, area) => {
        if (f.time >= 2.7)
          f.fx({ saturation: 0.45, contrast: 1.3, gain: [0.9, 1, 1.08], vignette: 0.6 }, area);
      },
      notes: [{ from: 2.7, to: 5.4, text: "Calque d’ajustement" }],
      poster: 0.7,
    },
  ),
  "structure-details": edit(
    "Quatre très gros plans se suivent, une demi-seconde chacun : la main, la lampe, la corde, le téléphone.",
    {
      length: 2.4,
      cuts: [
        take("bridge", 0, { look: [0.39, 0.4], zoom: 4 }),
        take("house", 0.6, { look: [0.27, 0.62], zoom: 4.4 }),
        take("rope", 1.2, { look: [0.4, 0.4], zoom: 3.4 }),
        take("junkyard", 1.8, { look: [0.42, 0.33], zoom: 4 }),
      ],
      sounds: [music(0, 2.4)],
      poster: 0.4,
    },
  ),
};
