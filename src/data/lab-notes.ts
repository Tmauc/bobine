import type { LabToolId } from "../config/navigation";

interface Notes {
  /** Things to try, in order. */
  tries: readonly string[];
  /** Limits of the module and what differs from Resolve. */
  limits: string;
  chapters: readonly (readonly [href: string, label: string])[];
}

export const labNotes: Record<LabToolId, Notes> = {
  trim: {
    tries: [
      "Avec le roll, coupe à l’instant où les pieds touchent le sol. La durée totale ne change pas.",
      "Avec le slip, fais commencer B plus tard : tu passes des pieds au visage sans toucher au reste.",
      "Avec le ripple, raccourcis A de dix images et regarde B et C avancer.",
      "Avec le slide, déplace B. Son contenu est le même, mais A et C changent de longueur.",
    ],
    limits:
      "Un plan garde ici 18 images au moins, et une poignée s’arrête quand le rush n’a plus d’image en réserve. Dans Resolve, le geste dépend de l’endroit où tu attrapes le clip avec l’outil Trim.",
    chapters: [
      ["/montage/la-page-edit-en-profondeur", "La page Edit en profondeur"],
      ["/montage/le-rythme", "Le rythme"],
    ],
  },
  grade: {
    tries: [
      "Pousse le point d’une roue : il teinte l’image dans la même direction que sur le vecteurscope.",
      "Le curseur sous la roue règle le niveau. Un double-clic remet la couleur au centre.",
      "Glisse « Avant et après » pour comparer, puis télécharge ton look en LUT.",
    ],
    limits:
      "Les calculs sont simplifiés pour apprendre. Resolve n’utilise pas exactement les mêmes formules, donc regarde toujours l’image et les scopes avant de livrer. La LUT attend une image déjà convertie en sRGB.",
    chapters: [
      ["/etalonnage/lire-les-scopes", "Lire les scopes"],
      ["/etalonnage/la-correction-primaire", "La correction primaire"],
    ],
  },
};
