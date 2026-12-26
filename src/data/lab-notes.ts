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
      "Avec le roll, coupe à l’instant où le tronc cache toute l’image. La durée totale ne change pas.",
      "Avec le slip, fais commencer B plus tard : le mur s’écarte et tu arrives droit sur le lac, sans toucher au reste.",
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
  scopes: {
    tries: [
      "Réponds d’abord avec les scopes, puis vérifie sur l’image.",
      "Sur la forme d’onde et la parade, cherche ce qui touche 0 ou 100 %, puis à quel endroit de gauche à droite.",
      "Sur le vecteurscope, lis la direction du nuage avant sa taille.",
    ],
    limits:
      "Les scopes sont calculés sur l’image affichée, en huit bits. Certaines images sont déréglées exprès pour l’exercice. Ceux de Resolve sont plus précis, mais se lisent de la même façon.",
    chapters: [
      ["/etalonnage/lire-les-scopes", "Lire les scopes"],
      ["/etalonnage/la-correction-primaire", "La correction primaire"],
    ],
  },
  match: {
    tries: [
      "Règle d’abord le niveau avec le curseur des lumières, puis la couleur avec Température et Teinte.",
      "Compare les deux parades : leurs pieds et leurs sommets doivent se ressembler, sans être identiques.",
      "Ferme les yeux deux secondes, rouvre-les et regarde l’eau des deux plans. Ton œil a le dernier mot.",
    ],
    limits:
      "L’écart est mesuré sur la moitié la plus claire de chaque cadre blanc, en points sur 100. Il ne tombe pas à zéro, même sur les plans d’origine : ce sont deux cadrages de la même rivière, et l’eau n’y a pas la même profondeur. Ce n’est pas une note.",
    chapters: [
      ["/etalonnage/raccorder-les-plans", "Raccorder les plans"],
      ["/etalonnage/la-correction-primaire", "La correction primaire"],
    ],
  },
  calculators: {
    tries: [
      "Entre la cadence et l’angle de ta caméra, puis reprends la vitesse trouvée dans le calcul du filtre ND.",
      "Prépare un tournage : débit, durée totale, puis nombre de cartes.",
      "Vérifie un recadrage vertical avant de filmer, pas après.",
    ],
    limits:
      "Les résultats sont des calculs exacts à partir de tes nombres. Le débit réel d’un fichier peut varier autour de la valeur annoncée par la caméra. L’adresse de la page garde tes nombres, tu peux l’envoyer.",
    chapters: [
      ["/montage/exposition-et-reglages-camera", "Exposition et réglages caméra"],
      ["/montage/ralentis-et-rampes-propres", "Ralentis et rampes propres"],
    ],
  },
  grade: {
    tries: [
      "Pousse le point d’une roue : il teinte l’image dans la même direction que sur le vecteurscope.",
      "Le curseur sous la roue règle le niveau. Un double-clic remet la couleur au centre.",
      "Glisse « Avant et après » pour comparer, puis télécharge ton look en LUT.",
    ],
    limits:
      "Les calculs sont simplifiés pour apprendre. Resolve n’utilise pas exactement les mêmes formules, donc regarde toujours l’image et les scopes avant de livrer. La LUT est à poser après la conversion de sortie, sur une image déjà en Rec.709 gamma 2,4. Le choix sRGB sert à une image convertie en sRGB.",
    chapters: [
      ["/etalonnage/lire-les-scopes", "Lire les scopes"],
      ["/etalonnage/la-correction-primaire", "La correction primaire"],
    ],
  },
};
