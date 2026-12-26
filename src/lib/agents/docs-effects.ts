import { timecode } from "../content/timecode";
import type { Library } from "./library";
import { link, type Doc } from "./markdown";

type Effect = Library["effects"][number];
type Clip = Effect["tutorials"][number];

const RECIPE_STATUS = {
  tutorial: "Recette résumée d'un tutoriel, lié dans la fiche.",
  reconstructed: "Recette reconstituée d'après l'écran, non testée. Le résultat peut différer.",
  verified: "Recette refaite dans DaVinci Resolve.",
};

function clipLine({ author, url, start, observed, confident }: Clip) {
  const youtube = url.startsWith("https://youtu.be/");
  const at = start === null ? "" : " " + timecode(start);
  // A stored address may already carry a time: the clip start replaces it.
  const href =
    youtube && start !== null ? `${url.replace(/\?t=\d+$/, "")}?t=${Math.floor(start)}` : url;
  const doubt = confident === false ? " (observation incertaine)" : "";
  return `- [${author}${at}](${href})${observed ? " : " + observed : ""}${doubt}`;
}

const section = (title: string, lines: string[]) =>
  lines.length ? `## ${title}\n\n${lines.join("\n")}` : "";

function effectBody(effect: Effect, related: string[]) {
  const facts = [
    `- Nom anglais : ${effect.nameEn}`,
    `- Type : ${effect.type}`,
    `- Difficulté : ${String(effect.difficulty)} sur 3`,
    `- Édition : ${effect.studioOnly ? "DaVinci Resolve Studio (payant)" : "version gratuite"}`,
    `- Statut : ${RECIPE_STATUS[effect.recipeStatus]}`,
  ];
  return [
    effect.summary,
    facts.join("\n"),
    section("Quand l'utiliser", [effect.when]),
    section("Au tournage", effect.shooting ? [effect.shooting] : []),
    section(
      "Étapes",
      effect.steps.map((step, index) => `${String(index + 1)}. ${step}`),
    ),
    section("À éviter", [effect.avoid]),
    section("Tutoriels", effect.tutorials.map(clipLine)),
    section("Exemples observés", effect.examples.map(clipLine)),
    section("Voir aussi", related),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function effectDocs({ effects, sources }: Library): Doc[] {
  const byId = new Map(effects.map((effect) => [effect.id, effect]));
  const accessed = new Map(sources.map((source) => [source.url, source.accessed]));
  return effects.map((effect) => {
    const clips = [...effect.tutorials, ...effect.examples];
    const urls = Array.from(new Set(clips.map(({ url }) => url)));
    const related = effect.related.flatMap((id) => {
      const other = byId.get(id);
      return other ? [`- ${link(other.name, "/effets/" + other.slug)}`] : [];
    });
    return {
      path: "/effets/" + effect.slug,
      kind: "effect",
      title: effect.name,
      summary: effect.summary,
      checked: urls
        .flatMap((url) => accessed.get(url) ?? [])
        .sort()
        .at(-1),
      verification: RECIPE_STATUS[effect.recipeStatus],
      sources: urls,
      keywords: [effect.nameEn, effect.type],
      body: effectBody(effect, related),
    };
  });
}
