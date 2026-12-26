import type { Input } from "./inputs";
import { collection, page, type Read } from "./library";
import { normalize, rank } from "./rank";

const MAX_PAGE_CHARS = 60_000;
const EMPTY = "Rien trouvé. Essaie d'autres mots, ou lis /llms.txt.";

export async function search(read: Read, { query, limit = 8 }: Input<"search">) {
  const found = rank(await collection(read, "search"), query, (item) => [
    [item.title, 5],
    [item.keywords.join(" "), 3],
    [item.summary, 2],
  ]).slice(0, limit);
  const lines = found.map((item) => `- ${item.title} : ${item.summary}\n  ${item.markdownUrl}`);
  return lines.join("\n") || EMPTY;
}

export async function getPage(read: Read, input: Input<"get_page">) {
  const content = await page(read, input.page);
  if (content === null) return "Page inconnue. Cherche d'abord avec l'outil search.";
  return content.length > MAX_PAGE_CHARS
    ? content.slice(0, MAX_PAGE_CHARS) + "\n\n[Coupé : ouvre l'adresse pour lire la suite.]"
    : content;
}

export async function findEffect(read: Read, input: Input<"find_effect">) {
  const { intent, maxDifficulty = 3, edition, limit = 5 } = input;
  const usable = (await collection(read, "effects")).filter(
    (effect) => effect.difficulty <= maxDifficulty && !(edition === "free" && effect.studioOnly),
  );
  const found = rank(usable, intent, (effect) => [
    [effect.name + " " + effect.nameEn, 5],
    [effect.type, 3],
    [effect.summary + " " + effect.when, 2],
  ]).slice(0, limit);
  const lines = found.map(
    (effect) =>
      `- ${effect.name} (${effect.nameEn}), difficulté ${String(effect.difficulty)} sur 3, ${effect.studioOnly ? "Studio" : "gratuit"}, recette ${effect.recipeStatus}\n  ${effect.summary}\n  ${effect.markdownUrl}`,
  );
  return lines.join("\n") || EMPTY;
}

export async function getResolveFeature(read: Read, { name }: Input<"get_resolve_feature">) {
  const features = await collection(read, "resolve-features");
  const wanted = normalize(name);
  const exact = features.filter((f) =>
    [f.id, f.name, f.nameEn].some((label) => normalize(label) === wanted),
  );
  const found = exact.length
    ? exact
    : rank(features, name, (f) => [[`${f.name} ${f.nameEn} ${f.id}`, 5]]).slice(0, 3);
  const lines = found.map((f) => {
    const cited = f.sources.map((s) => `${s.title}, p. ${String(s.page)} : ${s.url}`).join("\n  ");
    return `${f.name} (${f.nameEn}) : ${f.availability}. ${f.note} Vérifié le ${f.checked}.\n  ${cited}`;
  });
  return (
    lines.join("\n\n") ||
    "Fonction absente de la table. N'en déduis pas qu'elle est gratuite : vérifie dans le manuel officiel de Blackmagic Design."
  );
}
