import type { StillId } from "./stills";

/** Effects one licensed still, or two shots around a cut, can honestly illustrate. */
export const effectStills: Partial<Record<string, readonly StillId[]>> = {
  "halo-lumineux-sur-hautes-lumieres": ["house"],
  "raccord-dans-l-action": ["descent", "landing"],
  "decoupage-multi-angles-sur-dialogue": ["celia", "thom"],
  "revelation-log-vers-etalonne": ["houseLog", "house"],
  "coupe-franche-du-large-vers-le-serre": ["bridge", "thomClose"],
  "raccord-d-action-multi-angles": ["house", "reverse"],
  "bascule-de-palette-par-scene": ["city", "rope"],
  "etalonnage-froid-desature": ["city"],
  "etalonnage-chaud-contraste": ["rope"],
  "etalonnage-sarcelle-et-ambre": ["junkyard"],
  "cadre-dans-le-cadre": ["house"],
  "premier-plan-flou": ["celia"],
  "plan-fixe-d-ouverture-prolonge": ["forest"],
  "serie-de-plans-fixes-contemplatifs": ["desert", "cliffs"],
  "rendu-mat-a-noirs-releves": ["factory"],
  "progression-d-echelle-de-plan": ["bridge", "thomClose"],
};

export function hasPicture({ slug, demo }: { slug: string; demo?: string }): boolean {
  return Boolean(demo ?? effectStills[slug]);
}
