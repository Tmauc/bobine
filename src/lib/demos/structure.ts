import { black, rect, white } from "./drawing";
import { edit } from "./edit";
import { write } from "./lettering";
import type { Definition, Frame } from "./model";
import { run, take, voice } from "./shots-kit";
import { endings } from "./structure-endings";
import { palettes } from "./structure-light";
import { parts } from "./structure-parts";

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
        ...run(["river", "pagoda", "sunset", "towers"], 1.2, 0.75),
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
    "Quatre cadrages de la même scène, du plus large au plus serré. À chaque coupe, on se rapproche du toit de la pagode.",
    {
      length: 4.8,
      cuts: [
        take("pagoda", 0),
        take("pagoda", 1.2, { look: [0.5, 0.5], zoom: 1.6 }),
        take("pagoda", 2.4, { look: [0.49, 0.58], zoom: 2.6 }),
        take("pagoda", 3.6, { look: [0.485, 0.62], zoom: 4.2 }),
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
        take("river", 0),
        take("river", 1.2, { look: [0.35, 0.68], zoom: 2.8 }),
        take("pagoda", 2.4),
        take("pagoda", 3.6, { look: [0.485, 0.62], zoom: 3.8 }),
      ],
      notes: [
        { from: 1.2, to: 2.4, text: "Détail" },
        { from: 3.6, to: 4.8, text: "Détail" },
      ],
      poster: 0.35,
    },
  ),
  "structure-dialogue": edit(
    "Le découpage d’une conversation, sans acteur : le faon en plan large, sa tête de près, puis la rivière qui lui fait face, en coupes franches.",
    {
      length: 6,
      cuts: [
        take("fawnLive", 0, { push: 0 }),
        take("fawnLive", 2, { look: [0.55, 0.3], zoom: 2.2, push: 0 }),
        take("rapids", 4, { push: 0 }),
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
    "La même rivière sous deux angles : le courant en plan large, puis les rochers au bord de l’eau. La coupe ne casse pas le mouvement.",
    {
      length: 4,
      cuts: [take("rapids", 0, { push: 0 }), take("rocks", 2, { push: 0 })],
      notes: [{ from: 1.4, to: 2.6, text: "Même courant, autre angle" }],
      poster: 0.55,
    },
  ),
  "structure-action": edit(
    "Une seule action découpée en cinq plans courts, vus de plus ou moins loin : le faon regarde, sa tête de près, il se penche, son museau dans l’herbe, puis le plan large.",
    {
      length: 5,
      cuts: [
        take("fawnLive", 0, { at: 0.6, push: 0 }),
        take("fawnLive", 1, { at: 1.4, zoom: 2.3, look: [0.55, 0.3], push: 0 }),
        take("fawnLive", 2, { at: 2.4, zoom: 1.4, push: 0 }),
        take("fawnLive", 3, { at: 3.3, zoom: 2.4, look: [0.64, 0.72], push: 0 }),
        take("fawnLive", 4, { at: 3.7, push: 0 }),
      ],
      poster: 0.3,
    },
  ),
  "structure-motif": edit(
    "Le même plan de lanterne revient trois fois entre d’autres images, comme un refrain visuel.",
    {
      length: 5.4,
      cuts: run(
        ["lantern", "river", "towers", "lantern", "sunset", "dunes", "lantern"],
        0,
        0.77,
      ).map((cut) =>
        cut.shot === "lantern" ? { ...cut, look: [0.655, 0.38] as const, zoom: 1.7 } : cut,
      ),
      notes: [0, 2.31, 4.62].map((from) => ({ from, to: from + 0.77, text: "Refrain" })),
      poster: 0.5,
    },
  ),
  "structure-day": edit(
    "La journée se déroule dans l’ordre : la brume du matin, la rivière en plein jour, le coucher du soleil, puis les lanternes allumées la nuit.",
    {
      length: 5.6,
      cuts: run(["forest", "river", "cliffs", "lantern"], 0, 1.4),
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
