/** "Do I need Studio?", answered by what the reader wants to do. Facts come from the feature table. */
export const PRICE = {
  checked: "26 décembre 2026",
  euros: {
    label: "255 € hors taxes de vente",
    url: "https://www.blackmagicdesign.com/fr/products/davinciresolve",
  },
  dollars: {
    label: "295 $",
    url: "https://www.blackmagicdesign.com/products/davinciresolve/studio",
  },
};

export const answers = [
  {
    need: "Monter un vlog, un clip ou une interview",
    verdict: "free",
    text: "Couper, habiller, mixer, ralentir, stabiliser et exporter se font en version gratuite. Studio ajoute surtout des automatismes.",
    links: [{ href: "/montage/recettes-davinci-resolve", label: "Ce que fait chaque page" }],
  },
  {
    need: "Étalonner tes images",
    verdict: "free",
    text: "Roues, courbes, Qualifier, Power Windows, suivi et Color Warper sont là en version gratuite.",
    links: [{ href: "/etalonnage/les-outils-couleur-de-resolve", label: "Les outils couleur" }],
  },
  {
    need: "Nettoyer une voix",
    verdict: "free",
    text: "Noise Reduction, De-Esser, égaliseur et Dialogue Leveler suffisent pour un souffle régulier. Voice Isolation, contre un bruit compliqué, demande Studio.",
    links: [{ href: "/montage/nettoyer-une-voix-dans-fairlight", label: "La chaîne pas à pas" }],
  },
  {
    need: "Obtenir des sous-titres sans les taper",
    verdict: "studio",
    text: "La transcription automatique est réservée à Studio. En gratuit, tu les écris à la main ou tu les prépares ailleurs.",
    links: [{ href: "/effets/sous-titres-dynamiques-courts", label: "Des sous-titres à la main" }],
  },
  {
    need: "Sauver des images de nuit pleines de grain",
    verdict: "studio",
    text: "La réduction de bruit de la page Color est réservée à Studio. Le mieux reste d’exposer juste au tournage.",
    links: [{ href: "/montage/exposition-et-reglages-camera", label: "Régler l’exposition" }],
  },
  {
    need: "Détourer une personne sans fond vert",
    verdict: "studio",
    text: "Magic Mask est réservé à Studio. En gratuit, une fenêtre suivie fait le travail sur les cas simples.",
    links: [{ href: "/etalonnage/suivre-isoler-incruster", label: "Isoler sans Magic Mask" }],
  },
  {
    need: "Donner un rendu pellicule",
    verdict: "free",
    text: "Les effets tout faits (grain, halation, Film Look Creator) sont dans Studio. Le même genre de rendu se construit à la main en gratuit.",
    links: [{ href: "/etalonnage/halation-et-grain", label: "Avec et sans Studio" }],
  },
  {
    need: "Travailler en 10 bits, au-delà de l’Ultra HD ou de 60 images par seconde",
    verdict: "check",
    text: "La version gratuite va jusqu’en 3840 × 2160 à 60 images par seconde et lit le 10 bits en ProRes et en DNxHR. En H.264 et H.265, cela dépend de ton système : le H.264 en 10 bits ne passe pas sous Windows. Essaie un de tes fichiers avant d’acheter quoi que ce soit.",
    links: [{ href: "/montage/choisir-son-materiel", label: "Vérifier tes fichiers" }],
  },
  {
    need: "Livrer en HDR",
    verdict: "studio",
    text: "Le manuel 21 réserve les fonctions HDR à Studio (p. 261). La page produit de Blackmagic annonce pourtant de l’étalonnage HDR en gratuit : teste sur ta version avant de promettre une livraison HDR.",
    links: [
      { href: "/etalonnage/hdr-comprendre-avant-de-livrer", label: "Avant de livrer en HDR" },
    ],
  },
] as const;

export const verdicts = {
  free: "Gratuit suffit",
  studio: "Studio",
  check: "À vérifier",
} as const;
