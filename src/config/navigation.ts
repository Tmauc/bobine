export const guides = { montage: "Montage", etalonnage: "Étalonnage" };
export const sections = {
  ...guides,
  effets: "Effets",
  glossaire: "Glossaire",
  createurs: "Créateurs",
  ressources: "Ressources",
};
export const information = {
  sources: "Sources",
  credits: "Crédits",
  "mentions-legales": "Mentions légales",
  confidentialite: "Confidentialité",
};

export function chapterSection(guide: "editing" | "grading") {
  return guide === "editing" ? "montage" : "etalonnage";
}
