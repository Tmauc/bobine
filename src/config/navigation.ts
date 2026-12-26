export const guides = { montage: "Montage", etalonnage: "Étalonnage" };
/** Main rubrics, each with its own colour in tokens.css. */
export const sections = {
  parcours: "Parcours",
  ...guides,
  effets: "Effets",
  labo: "Labo",
  agents: "Agents",
};
export const references = {
  ecran: "Se repérer dans Resolve",
  depannage: "Dépannage",
  "gratuit-ou-studio": "Gratuit ou Studio",
  glossaire: "Glossaire",
  ateliers: "Ateliers",
  ressources: "Ressources",
  createurs: "Créateurs",
  recherche: "Recherche",
};
const { agents, ...lessons } = sections;
/** The header bar: what helps a human first, the agents last. */
export const headerLinks = {
  ...lessons,
  "gratuit-ou-studio": references["gratuit-ou-studio"],
  glossaire: references.glossaire,
  agents,
};
export const information = {
  sources: "Sources",
  credits: "Crédits",
  "mentions-legales": "Mentions légales",
  confidentialite: "Confidentialité",
  droits: "Droits et retrait",
};
/** Lab modules, keyed by the id used in `::lab{id="..."}`. The text is the page's promise. */
export const labTools = {
  trim: {
    slug: "trim",
    title: "Trim",
    seoTitle: "Trim : ripple, roll, slip et slide à manipuler",
    text: "Tire une coupe entre trois plans et regarde ce qui bouge, ce qui change et ce qui reste en place.",
  },
  "sound-cut": {
    slug: "son-et-coupe",
    title: "Son et coupe",
    seoTitle: "Coupe en J et coupe en L à écouter et à régler",
    text: "Décale l’entrée du son par rapport à l’image et écoute la coupe en J, la coupe franche et la coupe en L.",
  },
  rhythm: {
    slug: "rythme",
    title: "Rythme",
    seoTitle: "Couper sur la musique : trouve le tempo et pose tes coupes",
    text: "Tape un tempo, pose tes coupes sur les temps, puis compare un montage mécanique et un montage qui respire.",
  },
  scopes: {
    slug: "scopes",
    title: "Scopes",
    seoTitle: "Lire les scopes : dix exercices corrigés",
    text: "Dix images, dix questions. Réponds avec la forme d’onde, la parade et le vecteurscope, puis lis la correction.",
  },
  match: {
    slug: "raccord",
    title: "Raccord",
    seoTitle: "Raccorder deux plans : exercice avec mesure en direct",
    text: "Deux plans de la même scène, dont un déréglé. Rapproche-les avec les roues et suis l’écart sur le gris et sur la peau.",
  },
  calculators: {
    slug: "calculateurs",
    title: "Calculateurs",
    seoTitle: "Calculateurs vidéo : obturation, ND, débit, ralenti",
    text: "Obturation, filtre ND, poids des fichiers, ralenti et recadrage, avec la formule sous chaque résultat.",
  },
  grade: {
    slug: "etalonneur",
    title: "Étalonneur",
    seoTitle: "Étalonneur en ligne : roues, scopes et LUT",
    text: "Étalonne une image dans ton navigateur, lis les scopes en direct et récupère ton look en LUT.",
  },
} as const;
export type LabToolId = keyof typeof labTools;
export const isLabTool = (id: string): id is LabToolId => Object.hasOwn(labTools, id);
export const labPath = (id: LabToolId) => "/labo/" + labTools[id].slug;

export const rootPages = [
  ...Object.keys({ ...sections, ...references, ...information }).map((key) => "/" + key),
  ...Object.values(labTools).map(({ slug }) => "/labo/" + slug),
];

export function chapterSection(guide: "editing" | "grading"): keyof typeof guides {
  return guide === "editing" ? "montage" : "etalonnage";
}
