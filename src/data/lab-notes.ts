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
  "sound-cut": {
    tries: [
      "Écoute la coupe franche, puis la coupe en J. Regarde à quel moment tu t’attends à changer de lieu.",
      "Passe en coupe en L : la forêt reste dans l’oreille alors que l’image a changé.",
      "Réduis le décalage à trois ou quatre images et cherche à partir de quand tu l’entends.",
    ],
    limits:
      "L’image change toujours au même endroit, seul le son se déplace. Les deux sons se suivent sans se mélanger, avec un fondu trop court pour s’entendre. Dans un vrai montage, tu peux aussi les faire se chevaucher.",
    chapters: [
      ["/montage/le-rythme", "Le rythme"],
      ["/montage/musique-et-sound-design", "Musique et sound design"],
      ["/effets/coupe-en-j", "La coupe en J, pas à pas"],
    ],
  },
  rhythm: {
    tries: [
      "Lis « Chaque temps », puis « Laisser respirer », au même tempo.",
      "Mets une musique que tu aimes, tape son tempo avec le bouton, puis pose tes coupes.",
      "Pars de « Chaque mesure » et ajoute une seule série rapide. Cherche l’endroit où elle surprend.",
    ],
    limits:
      "Le tempo s’arrête à 170 BPM pour ne jamais dépasser trois changements d’image par seconde, le seuil retenu pour les personnes photosensibles. Le tambour est rejoué à chaque temps : sa hauteur ne change pas avec le tempo.",
    chapters: [
      ["/montage/le-rythme", "Le rythme"],
      ["/montage/musique-et-sound-design", "Musique et sound design"],
      ["/effets/coupes-calees-sur-le-rythme", "Coupes calées sur le rythme"],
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
