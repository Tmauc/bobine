/** Reading order of each guide, track by track. A chapter's `order` only ranks it inside its track. */
const TRACKS = {
  editing: [
    "Démarrer",
    "Tourner",
    "Raconter",
    "Resolve pas à pas",
    "Façonner",
    "Selon ton projet",
    "Travailler longtemps",
    "Progresser",
  ],
  grading: [
    "Comprendre",
    "Corriger",
    "Sculpter",
    "Créer un look",
    "Gérer la couleur jusqu'au bout",
    "Selon ton projet",
    "Progresser",
  ],
};

export interface Placed {
  guide: keyof typeof TRACKS;
  track: string;
  order: number;
}

export function trackRank({ guide, track }: Placed): number {
  const rank = TRACKS[guide].indexOf(track);
  if (rank < 0) throw Error(`Unknown track in the ${guide} guide: ${track}`);
  return rank;
}

/** Montage before grading, then track by track. */
export function byReadingOrder(a: Placed, b: Placed): number {
  return a.guide.localeCompare(b.guide) || trackRank(a) - trackRank(b) || a.order - b.order;
}
