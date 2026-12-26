import type { Library } from "./library";
import { link, type Doc } from "./markdown";

export function termDocs({ glossary, sources }: Library): Doc[] {
  const terms = new Map(glossary.map((term) => [term.id, term]));
  const bySource = new Map(sources.map((source) => [source.id, source]));
  return glossary.map((term) => {
    const cited = term.sources.flatMap((id) => bySource.get(id) ?? []);
    const related = term.related.flatMap((id) => {
      const other = terms.get(id);
      return other ? [link(other.term, "/glossaire/" + other.slug)] : [];
    });
    const body = [
      `Terme anglais : ${term.termEn}`,
      term.definition,
      term.example ? "Exemple : " + term.example : "",
      related.length ? "Voir aussi : " + related.join(", ") : "",
      ...cited.map((source) => `- [${source.author}, ${source.title}](${source.url})`),
    ];
    return {
      path: "/glossaire/" + term.slug,
      kind: "term",
      title: term.term,
      summary: term.definition,
      verification: cited.length
        ? "Définition rédigée par le site, sources liées."
        : "Définition rédigée par le site, sans source externe.",
      sources: cited.map((source) => source.url),
      keywords: [term.termEn],
      body: body.filter(Boolean).join("\n\n"),
    };
  });
}

export function creatorDocs({ creators }: Library): Doc[] {
  return creators.map((creator) => ({
    path: "/createurs/" + creator.slug,
    kind: "creator",
    title: creator.name,
    summary: creator.bio,
    verification: "Présentation rédigée par le site d'après les vidéos liées.",
    sources: creator.platforms,
    keywords: creator.teaches,
    body: [
      creator.role,
      creator.bio,
      "Ce qu'on apprend : " + creator.teaches.join(", "),
      creator.sourcesNote,
      creator.platforms.map((url) => `- ${url}`).join("\n"),
    ].join("\n\n"),
  }));
}
