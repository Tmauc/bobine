import type { Library } from "./library";
import type { Doc } from "./markdown";

const LABELS = { studio: "Studio", free: "Gratuit", unknown: "Non vérifié" };

export function featuresDoc({ features }: Library): Doc {
  const rows = features.map(({ name, nameEn, availability, note, sources }) => {
    const cited = sources
      .map((source) => `[doc ${source.version}, p. ${String(source.page)}](${source.url})`)
      .join(", ");
    return `- **${name}** (${nameEn}) : ${LABELS[availability]}. ${note} ${cited}`;
  });
  return {
    path: "/agents/fonctions-resolve",
    kind: "reference",
    markdownOnly: true,
    title: "Fonctions de DaVinci Resolve : gratuit ou Studio",
    summary: "Quelles fonctions demandent la version Studio, avec la page de la documentation.",
    checked: features
      .map(({ checked }) => checked)
      .sort()
      .at(-1),
    verification:
      "Documentation officielle de Blackmagic Design. La mention « Studio Version Only » du manuel fait foi.",
    sources: Array.from(new Set(features.flatMap((f) => f.sources.map(({ url }) => url)))),
    body:
      "Liste partielle : une fonction absente d'ici n'est pas forcément gratuite.\n\n" +
      rows.join("\n"),
  };
}
