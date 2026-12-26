/** Chapters that teach each type of effect. Sharing words with any other chapter is a coincidence. */
export const teachers: Record<string, readonly string[]> = {
  cadre: [
    "/montage/cadre-et-composition",
    "/montage/monter-pour-l-ecran-vertical",
    "/montage/fusion-sans-peur",
  ],
  couleur: [
    "/montage/la-couleur",
    "/etalonnage/rcm-ou-cst",
    "/etalonnage/la-correction-primaire",
    "/etalonnage/raccorder-les-plans",
    "/etalonnage/la-peau",
    "/etalonnage/les-corrections-locales",
    "/etalonnage/densite-et-saturation-soustractive",
    "/etalonnage/harmonies-de-couleurs",
    "/etalonnage/construire-un-look",
    "/etalonnage/looks-decortiques",
    "/etalonnage/suivre-isoler-incruster",
  ],
  effet: [
    "/montage/transitions-mouvement-et-effets",
    "/montage/fusion-sans-peur",
    "/montage/ralentis-et-rampes-propres",
    "/montage/exposition-et-reglages-camera",
    "/etalonnage/les-corrections-locales",
    "/etalonnage/texture",
    "/etalonnage/halation-et-grain",
    "/etalonnage/suivre-isoler-incruster",
  ],
  mouvement: ["/montage/transitions-mouvement-et-effets", "/montage/ralentis-et-rampes-propres"],
  ouverture: ["/montage/l-ouverture"],
  son: [
    "/montage/musique-et-sound-design",
    "/montage/la-voix-off-et-la-parole",
    "/montage/nettoyer-une-voix-dans-fairlight",
    "/montage/la-page-edit-en-profondeur",
    "/montage/monter-un-clip-musical",
  ],
  structure: [
    "/montage/construire-l-histoire",
    "/montage/l-ouverture",
    "/montage/le-rythme",
    "/montage/couverture-d-une-scene",
    "/montage/transitions-mouvement-et-effets",
    "/montage/monter-un-clip-musical",
    "/montage/monter-un-documentaire",
    "/montage/monter-un-vlog",
  ],
  texte: ["/montage/textes-et-habillage"],
  transition: ["/montage/transitions-mouvement-et-effets"],
};
/** Below this closeness, no chapter really covers the effect: better no link than a wrong one. */
const CLEAR = 0.07;

/** The closest teacher among ranked chapters. A type taught by one chapter always goes there. */
export function homeChapter(type: string, ranked: readonly { id: string; score: number }[]) {
  const allowed = teachers[type] ?? [];
  const best = ranked.find(({ id }) => allowed.includes(id));
  return best && (allowed.length === 1 || best.score >= CLEAR) ? best : undefined;
}
