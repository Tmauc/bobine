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
export const rootPages = Object.keys({ ...sections, ...references, ...information }).map(
  (key) => "/" + key,
);

export function chapterSection(guide: "editing" | "grading"): keyof typeof guides {
  return guide === "editing" ? "montage" : "etalonnage";
}
