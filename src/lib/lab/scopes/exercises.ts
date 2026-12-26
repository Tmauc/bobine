import type { StillId } from "../../../data/stills";
import { LOOK_PRESETS, type Look, type RGB } from "../../grade";

/** Pixels pointed out in the correction, tested on 8-bit values. */
export const MARKS = {
  white: ([r, g, b]: RGB) => Math.min(r, g, b) >= 253,
  black: ([r, g, b]: RGB) => Math.max(r, g, b) <= 2,
  red: ([r, g, b]: RGB) => r >= 253 && Math.min(g, b) < 253,
} as const;

export interface Exercise {
  readonly still: StillId;
  /** Change made on purpose to the picture, or nothing. */
  readonly look?: Partial<Look>;
  /** Part of the picture that is shown and measured: left, top, width, height, from 0 to 1. */
  readonly crop?: readonly [number, number, number, number];
  /** Keep the picture covered until the answer. */
  readonly hidden?: boolean;
  readonly question: string;
  readonly choices: readonly [string, string, string];
  readonly answer: 0 | 1 | 2;
  readonly why: string;
  readonly mark?: keyof typeof MARKS;
}

/** Every claim below is measured in tests/unit/lab-scopes.test.ts. */
export const EXERCISES: readonly Exercise[] = [
  {
    still: "desert",
    look: { gain: [1.15, 1.15, 1.15] },
    question: "Où sont les hautes lumières brûlées ?",
    choices: ["À gauche", "Au centre", "À droite"],
    answer: 0,
    why: "Sur la forme d’onde, la trace touche le haut du côté gauche. La forme d’onde garde la position horizontale : c’est le soleil.",
    mark: "white",
  },
  {
    still: "forest",
    question: "Dans quelle partie de l’image les noirs occupent-ils le plus de place ?",
    choices: ["À gauche", "Au centre", "À droite"],
    answer: 2,
    why: "La trace du bas s’épaissit vers la droite sur la forme d’onde : la montagne y remplit le cadre, la brume claire disparaît.",
  },
  {
    still: "duskLog",
    question: "Que dit la forme d’onde de ce plan ?",
    choices: ["Il est brûlé", "Ses noirs sont bouchés", "Son contraste est très faible"],
    answer: 2,
    why: "La trace reste tassée dans la moitié basse, sans toucher 0 ni 100 %. Rien n’est perdu : l’image attend sa conversion ou son contraste.",
  },
  {
    still: "lantern",
    look: { offset: [-0.02, -0.02, -0.02] },
    question: "Qu’est-ce qui est perdu dans cette image ?",
    choices: ["Du détail dans les ombres", "Du détail dans les lumières", "Rien"],
    answer: 0,
    why: "La trace s’écrase en ligne sur le 0 de la forme d’onde. Ces pixels sont tous au même noir : aucun réglage placé après ne les sépare.",
    mark: "black",
  },
  {
    still: "dusk",
    crop: [0, 0.05, 1, 0.45],
    question: "Quelle dominante lis-tu sur la parade ?",
    choices: ["Rouge", "Verte", "Bleue"],
    answer: 2,
    why: "Le canal bleu est le plus haut, le rouge le plus bas, du pied au sommet. Ici, c’est l’ambiance voulue, pas une erreur.",
  },
  {
    still: "garden",
    look: { lift: [0, 0.02, 0] },
    question: "Où se trouve la dominante verte ?",
    choices: ["Dans les ombres", "Dans les lumières", "Partout pareil"],
    answer: 0,
    why: "Sur la parade, seul le pied du vert est décollé du bas. Les sommets des trois canaux restent proches : tu corriges avec la roue des ombres.",
  },
  {
    still: "cliffs",
    question: "Quel canal est écrêté ?",
    choices: ["Le rouge", "Le vert", "Le bleu"],
    answer: 0,
    why: "Le rouge touche le haut de la parade, les deux autres non. La luminosité semble correcte, mais le détail du couchant est perdu dans ce canal.",
    mark: "red",
  },
  {
    still: "lantern",
    hidden: true,
    question: "L’image est cachée. Quelle ambiance annonce le vecteurscope ?",
    choices: ["Froide, vers le bleu", "Chaude, vers le jaune et le rouge", "Neutre, sans couleur"],
    answer: 1,
    why: "Le nuage part du centre et s’étire entre les repères jaune et rouge. Plus il s’éloigne du centre, plus la couleur est saturée.",
  },
  {
    still: "rocks",
    look: { tint: -0.45 },
    crop: [0.28, 0.28, 0.1, 0.12],
    question: "Seul un rocher gris est mesuré. De quel côté tire-t-il ?",
    choices: ["Vers le magenta", "Vers le vert", "Il est neutre"],
    answer: 1,
    why: "Un gris devrait rester au centre du vecteurscope. Ici le nuage en sort vers le vert. Un peu de teinte vers le magenta l’y ramène.",
  },
  {
    still: "nightFlight",
    question: "La trace est basse. Que fais-tu ?",
    choices: ["Je monte tout vers 100 %", "J’écrase les noirs", "Rien d’obligatoire"],
    answer: 2,
    why: "Le plan est sombre exprès et rien n’est bouché ni brûlé. Une trace basse n’est pas une erreur : c’est l’intention de la scène qui décide.",
  },
];

export const lookOf = ({ look }: Exercise): Look => ({ ...LOOK_PRESETS.neutral, ...look });

export function readExercise(text: string | null): number {
  const number = text && /^\d{1,2}$/.test(text) ? Number(text) : 1;
  return Math.min(EXERCISES.length, Math.max(1, number)) - 1;
}
