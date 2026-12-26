/** Title and description templates for the pages generated from content. */

/** Whole sentences up to `max` characters, and always at least the first one. */
export function excerpt(text: string, max = 160): string {
  const [first = "", ...rest] = text.split(/(?<=[.!?])\s+(?=[\p{Lu}0-9])/u);
  let out = first;
  for (const sentence of rest) {
    if (out.length + sentence.length + 1 > max) break;
    out += " " + sentence;
  }
  return out;
}

interface EffectFacts {
  name: string;
  summary: string;
  steps: readonly string[];
  studioOnly: boolean;
}

export function effectMeta({ name, summary, steps, studioOnly }: EffectFacts) {
  const edition = studioOnly ? "version Studio requise" : "version gratuite";
  const count = steps.length > 1 ? `${String(steps.length)} étapes` : "1 étape";
  return {
    title: name.length <= 30 ? `${name} dans DaVinci Resolve` : `${name} (Resolve)`,
    description: `${summary} ${count} dans Resolve, ${edition}.`,
  };
}

export function termMeta({
  term,
  termEn,
  definition,
}: {
  term: string;
  termEn: string;
  definition: string;
}) {
  const both = `${term} (${termEn}) : définition`;
  const english = term.toLowerCase() !== termEn.toLowerCase();
  return {
    title: english && both.length <= 56 ? both : `${term} : définition en montage vidéo`,
    description: excerpt(definition),
  };
}

export function creatorMeta({ name, bio }: { name: string; bio: string }) {
  return { title: `${name} : techniques et vidéos étudiées`, description: excerpt(bio) };
}
