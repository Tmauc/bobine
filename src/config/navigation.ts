export const guides = { montage: "Montage", etalonnage: "Étalonnage" };
/** Main rubrics, each with its own colour in tokens.css. */
export const sections = { ...guides, effets: "Effets", labo: "Labo", agents: "Agents" };
export const references = {
  glossaire: "Glossaire",
  createurs: "Créateurs",
  ressources: "Ressources",
  recherche: "Recherche",
  "gratuit-ou-studio": "Gratuit ou Studio",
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
