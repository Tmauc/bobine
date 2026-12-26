import { findDemo } from "./catalog";
import { loadFonts } from "./lettering";
import { loadFilm, loadPoster, releaseFilm } from "./media";
import { createDemo, type Settings } from "./model";

export type Demo = ReturnType<typeof createDemo>;

/** Aborting the signal gives back the clips, loaded or not: the demo must not paint anymore. */
export async function loadDemo(
  id: string,
  settings: Settings = {},
  signal?: AbortSignal,
): Promise<Demo> {
  const definition = await findDemo(id);
  if (!definition) throw new RangeError(`Unknown demo: ${id}`);
  signal?.throwIfAborted();
  const films = definition.sources.map(async (name) => [name, await loadFilm(name)] as const);
  signal?.addEventListener("abort", () => {
    definition.sources.forEach(releaseFilm);
  });
  const [reel] = await Promise.all([Promise.all(films), loadFonts()]);
  return createDemo(definition, new Map(reel), settings);
}

/** The demo with the still of each clip: enough to paint its poster. */
export async function loadPosterDemo(id: string): Promise<Demo | undefined> {
  const definition = await findDemo(id);
  if (!definition) return undefined;
  const films = definition.sources.map(async (name) => [name, await loadPoster(name)] as const);
  const [reel] = await Promise.all([Promise.all(films), loadFonts()]);
  return createDemo(definition, new Map(reel));
}
