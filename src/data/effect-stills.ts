import type { StillId } from "./stills";

/** Effects one licensed still, or two shots around a cut, can honestly illustrate. */
export const effectStills: Partial<Record<string, readonly StillId[]>> = {
  "halo-lumineux-sur-hautes-lumieres": ["lantern"],
  "raccord-dans-l-action": ["fawn", "fawnDown"],
  "decoupage-multi-angles-sur-dialogue": ["fawn", "river"],
  "revelation-log-vers-etalonne": ["pagodaLog", "pagoda"],
  "coupe-franche-du-large-vers-le-serre": ["river", "rocks"],
  "raccord-d-action-multi-angles": ["river", "rocks"],
  "bascule-de-palette-par-scene": ["dusk", "sunset"],
  "etalonnage-froid-desature": ["dusk"],
  "etalonnage-chaud-contraste": ["sunset"],
  "etalonnage-sarcelle-et-ambre": ["cliff"],
  "cadre-dans-le-cadre": ["lanternWide"],
  "premier-plan-flou": ["river"],
  "plan-fixe-d-ouverture-prolonge": ["forest"],
  "serie-de-plans-fixes-contemplatifs": ["desert", "cliffs"],
  "rendu-mat-a-noirs-releves": ["garden"],
  "progression-d-echelle-de-plan": ["river", "rocks"],
};

export function hasPicture({ slug, demo }: { slug: string; demo?: string }): boolean {
  return Boolean(demo ?? effectStills[slug]);
}
