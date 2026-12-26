import type { Sound } from "./timeline";
import type { WaveName } from "./waves";

const names: Record<WaveName, string> = {
  drums: "percussions",
  forest: "ambiance de forêt",
  impact: "impact",
  whoosh: "souffle d’air",
  wind: "vent",
  voice: "voix",
};
const filters = { muffled: "étouffé", radio: "filtrée" };
const list = new Intl.ListFormat("fr");
const seconds = (time: number) => time.toLocaleString("fr-FR", { maximumFractionDigits: 1 });

/** What a demo makes heard and when, for those who do not hear it. */
export function transcript(sounds: readonly Sound[]) {
  const groups = Map.groupBy(
    sounds.toSorted((a, b) => a.start - b.start),
    ({ wave, filter }) => names[wave] + (filter ? ` ${filters[filter]}` : ""),
  );
  return Array.from(groups, ([name, group]) => {
    const times = group.map(({ wave, start, end }) =>
      wave === "impact" ? `à ${seconds(start)} s` : `de ${seconds(start)} à ${seconds(end)} s`,
    );
    return `${name} ${list.format(times)}`;
  }).join(", ");
}
