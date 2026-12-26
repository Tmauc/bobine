import { crop, nd, shutter, slowMotion, weight, type Result } from "./formulas";

interface Field {
  readonly name: string;
  readonly label: string;
  readonly unit: string;
  readonly value: number;
  readonly max: number;
}
export interface Calculator {
  readonly id: string;
  readonly title: string;
  readonly help: string;
  readonly fields: readonly Field[];
  readonly run: (values: Record<string, number>) => Result;
}
const field = (name: string, label: string, unit: string, value: number, max: number): Field => ({
  name,
  label,
  unit,
  value,
  max,
});

export const CALCULATORS: readonly Calculator[] = [
  {
    id: "shutter",
    title: "Obturation et angle",
    help: "À 180°, l’obturateur reste ouvert la moitié du temps d’une image.",
    fields: [
      field("fps", "Cadence", "i/s", 25, 10_000),
      field("angle", "Angle", "degrés", 180, 360),
      field("speed", "Vitesse à convertir en angle, 1/", "s", 100, 100_000),
    ],
    run: ({ fps = 0, angle = 0, speed = 0 }) => shutter({ fps, angle, speed }),
  },
  {
    id: "nd",
    title: "Filtre ND",
    help: "Mesure sans filtre, à l’ouverture et à l’ISO que tu veux garder.",
    fields: [
      field("measured", "Vitesse mesurée sans filtre, 1/", "s", 1000, 100_000),
      field("wanted", "Vitesse voulue, 1/", "s", 50, 100_000),
    ],
    run: ({ measured = 0, wanted = 0 }) => nd({ measured, wanted }),
  },
  {
    id: "weight",
    title: "Poids des fichiers",
    help: "Lis le débit dans le menu de ta caméra. Attention, Mb veut dire mégabits, pas mégaoctets.",
    fields: [
      field("bitrate", "Débit", "Mb/s", 100, 100_000),
      field("minutes", "Durée", "minutes", 45, 100_000),
    ],
    run: ({ bitrate = 0, minutes = 0 }) => weight({ bitrate, minutes }),
  },
  {
    id: "slow",
    title: "Durée d’un ralenti",
    help: "Une image filmée devient une image de ta timeline, sans image inventée.",
    fields: [
      field("filmed", "Cadence filmée", "i/s", 100, 10_000),
      field("timeline", "Cadence de la timeline", "i/s", 25, 1000),
      field("take", "Durée filmée", "secondes", 3, 100_000),
    ],
    run: ({ filmed = 0, timeline = 0, take = 0 }) => slowMotion({ filmed, timeline, take }),
  },
  {
    id: "crop",
    title: "Recadrage",
    help: "Le plus grand cadre au format de sortie qui tient dans ton image.",
    fields: [
      field("width", "Largeur filmée", "px", 3840, 20_000),
      field("height", "Hauteur filmée", "px", 2160, 20_000),
      field("outWidth", "Largeur de sortie", "px", 1080, 20_000),
      field("outHeight", "Hauteur de sortie", "px", 1920, 20_000),
    ],
    run: ({ width = 0, height = 0, outWidth = 0, outHeight = 0 }) =>
      crop({ width, height, outWidth, outHeight }),
  },
];
