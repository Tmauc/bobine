import { black, rect, white } from "./drawing";
import { edit } from "./edit";
import { write } from "./lettering";
import type { Definition, Frame } from "./model";
import { run, take, voice } from "./shots-kit";
import { endings } from "./structure-endings";
import { palettes } from "./structure-light";
import { parts } from "./structure-parts";

const wideThenClose = { look: [0.41, 0.5] } as const;

function tag(f: Frame, text: string, height: number) {
  rect(f.c, white, 0, height - 66, 148, 66);
  write(f.c, text, 24, height - 18, { size: 42, align: "left", color: black });
}

/** The order of the shots carries the idea. */

export const demos: Record<string, Definition> = {
  "structure-loop": edit(
    "La vidéo s’ouvre et se ferme sur le même cadrage de falaise. Entre les deux, d’autres lieux défilent.",
    {
      length: 5.4,
      cuts: [
        take("cliffs", 0),
        ...run(["bridge", "house", "rope", "city"], 1.2, 0.75),
        take("cliffs", 4.2),
      ],
      notes: [
        { from: 0, to: 1.2, text: "Ouverture" },
        { from: 4.2, to: 5.4, text: "Même cadre" },
      ],
      poster: 0.9,
    },
  ),
  "structure-scale": edit(
    "Quatre cadrages de la même scène, du plus large au plus serré. À chaque coupe, on se rapproche de l’homme.",
    {
      length: 4.8,
      cuts: [
        take("house", 0, wideThenClose),
        take("house", 1.2, { look: [0.4, 0.55], zoom: 1.75 }),
        take("house", 2.4, { look: [0.413, 0.5], zoom: 3 }),
        take("trio", 3.6, { look: [0.27, 0.36], zoom: 2.1 }),
      ],
      notes: [
        { from: 0, to: 1.2, text: "Large" },
        { from: 1.2, to: 2.4, text: "Moyen" },
        { from: 2.4, to: 3.6, text: "Rapproché" },
        { from: 3.6, to: 4.8, text: "Très serré" },
      ],
      poster: 0.6,
    },
  ),
  "structure-inserts": edit(
    "Le montage alterne un plan large, un détail en très gros plan, puis un autre large et un autre détail.",
    {
      length: 4.8,
      cuts: [
        take("bridge", 0),
        take("bridge", 1.2, { look: [0.39, 0.4], zoom: 4 }),
        take("house", 2.4),
        take("house", 3.6, { look: [0.27, 0.62], zoom: 4.4 }),
      ],
      notes: [
        { from: 1.2, to: 2.4, text: "Détail" },
        { from: 3.6, to: 4.8, text: "Détail" },
      ],
      poster: 0.35,
    },
  ),
  "structure-dialogue": edit(
    "Une conversation passe du plan large au visage de l’homme, puis à celui de la femme, en coupes franches.",
    {
      length: 6,
      cuts: [
        take("wide", 0, { at: 1, look: [0.5, 0.35] }),
        take("thom", 2, { look: [0.32, 0.45], push: 0 }),
        take("celia", 4, { push: 0 }),
      ],
      sounds: [voice(0.3, 5.7)],
      notes: [
        { from: 0, to: 2, text: "Large" },
        { from: 2, to: 4, text: "Champ" },
        { from: 4, to: 6, text: "Contrechamp" },
      ],
      poster: 0.45,
    },
  ),
  "structure-angles": edit(
    "L’homme sort de la maison, vu de face en plan large. La coupe passe dans son dos pendant qu’il avance, et la marche continue.",
    {
      length: 4,
      cuts: [take("doorway", 0, { push: 0, look: [0.45, 0.5] }), take("garden", 2, { push: 0 })],
      notes: [{ from: 1.4, to: 2.6, text: "Même geste, autre angle" }],
      poster: 0.55,
    },
  ),
  "structure-action": edit(
    "Une seule action découpée en cinq plans courts, vus de plus ou moins loin : la descente en large, la descente de plus près, les bottes au sol, la corde, l’arrivée.",
    {
      length: 5,
      cuts: [
        take("descent", 0, { push: 0 }),
        take("descent", 1, { at: 0.5, zoom: 2.4, push: 0 }),
        take("landing", 2, { push: 0, zoom: 1.9, look: [0.7, 0.6] }),
        take("landing", 3, { at: 0.9, push: 0 }),
        take("landing", 4, { at: 2, push: 0 }),
      ],
      poster: 0.3,
    },
  ),
  "structure-motif": edit(
    "Le même plan de lampe revient trois fois entre d’autres images, comme un refrain visuel.",
    {
      length: 5.4,
      cuts: run(["house", "bridge", "city", "house", "rope", "dunes", "house"], 0, 0.77).map(
        (cut) => (cut.shot === "house" ? { ...cut, look: [0.27, 0.62] as const, zoom: 3 } : cut),
      ),
      notes: [0, 2.31, 4.62].map((from) => ({ from, to: from + 0.77, text: "Refrain" })),
      poster: 0.5,
    },
  ),
  "structure-day": edit(
    "La journée se déroule dans l’ordre : la brume du matin, la rue en plein jour, le coucher du soleil, puis la maison éclairée le soir.",
    {
      length: 5.6,
      cuts: run(["forest", "bridge", "cliffs", "house"], 0, 1.4),
      overlay: (f, [, , , height], cut) => {
        tag(f, ["7 h", "14 h", "20 h", "23 h"][cut] ?? "", height);
      },
      poster: 0.6,
    },
  ),
  ...palettes,
  ...endings,
  ...parts,
};
