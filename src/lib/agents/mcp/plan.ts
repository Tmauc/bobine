import { absolute, markdownPath } from "../urls";
import type { Input } from "./inputs";

type Step = [title: string, chapter: string, action: string];

const DELIVERY = {
  web: [
    "/etalonnage/exporter-sans-mauvaise-surprise",
    "Exporte puis compare le fichier sur un autre écran.",
  ],
  social: [
    "/montage/monter-pour-l-ecran-vertical",
    "Vérifie le cadrage vertical et les zones couvertes par l'interface.",
  ],
  client: [
    "/etalonnage/livrer-web-client-festival",
    "Demande le cahier des charges avant d'exporter.",
  ],
  festival: [
    "/etalonnage/livrer-web-client-festival",
    "Suis les spécifications du festival, pas une habitude.",
  ],
  hdr: ["/etalonnage/hdr-comprendre-avant-de-livrer", "La livraison HDR demande Resolve Studio."],
} as const;

const FOOTAGE = {
  log: "Images log : transforme-les vers l'espace de travail et d'affichage avant tout réglage.",
  raw: "Images RAW : règle d'abord le décodage (ISO, température), puis la gestion des couleurs.",
  hdr: "Images HDR : choisis la destination HDR ou SDR avant de commencer.",
  rec709: "Images Rec.709 : pas de transformation d'entrée, ménage les hautes lumières.",
  phone: "Images de téléphone : vérifie le profil enregistré avant de choisir la transformation.",
  unknown: "Identifie d'abord le profil enregistré par la caméra : toute la suite en dépend.",
};

function steps(input: Input<"plan_grade">): Step[] {
  const { footage, delivery = "web", sources, people, edition } = input;
  const [deliveryChapter, deliveryAction] = DELIVERY[delivery];
  const several = sources === "several_cameras";
  const list: (Step | false)[] = [
    [
      "Régler l'écran et la pièce",
      "/etalonnage/l-ecran-et-la-piece",
      "Juge sur un affichage connu.",
    ],
    ["Gérer les couleurs", "/etalonnage/gerer-les-couleurs", FOOTAGE[footage]],
    footage === "phone" && [
      "Images de téléphone",
      "/etalonnage/filmer-et-etalonner-au-telephone",
      "Lis les limites de tes fichiers avant de les pousser.",
    ],
    [
      "Lire les scopes",
      "/etalonnage/lire-les-scopes",
      "Mesure noirs, blancs et dominante avant de toucher.",
    ],
    [
      "Corriger chaque plan",
      "/etalonnage/la-correction-primaire",
      "Exposition, balance, contraste, saturation, avant la conversion de sortie.",
    ],
    [
      "Raccorder",
      several ? "/etalonnage/raccorder-plusieurs-cameras" : "/etalonnage/raccorder-les-plans",
      "Choisis un plan de référence et aligne les autres sur lui.",
    ],
    people === true && [
      "Soigner la peau",
      "/etalonnage/la-peau",
      "Contrôle les visages sur le vecteurscope.",
    ],
    [
      "Corrections locales",
      "/etalonnage/les-corrections-locales",
      "Seulement là où l'image le demande.",
    ],
    [
      "Construire le look",
      "/etalonnage/construire-un-look",
      "Après la correction, jamais à sa place.",
    ],
    edition === "studio" && [
      "Texture et bruit",
      "/etalonnage/texture",
      "Réduction de bruit juste après la conversion, grain en fin de chaîne.",
    ],
    ["Livrer", deliveryChapter, deliveryAction],
  ];
  return list.filter((step) => step !== false);
}

export function planGrade(input: Input<"plan_grade">) {
  const lines = steps(input).map(
    ([title, chapter, action], index) =>
      `${String(index + 1)}. ${title}. ${action}\n   ${absolute(markdownPath(chapter))}`,
  );
  const free =
    input.edition === "free"
      ? "\n\nVersion gratuite : la réduction de bruit, le grain et plusieurs effets sont réservés à Studio. Vérifie avec get_resolve_feature."
      : "";
  return lines.join("\n") + free;
}
