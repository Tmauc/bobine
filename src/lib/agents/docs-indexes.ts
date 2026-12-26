import { chapterSection, guides } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";
import type { Library } from "./library";
import { link, type Doc } from "./markdown";

const list = (docs: Doc[]) =>
  docs.map((doc) => `- ${link(doc.title, doc.path)} : ${doc.summary}`).join("\n");

function index(path: string, title: string, summary: string, body: string): Doc {
  const verification = "Liste produite à partir du contenu du site.";
  return { path, kind: "index", title, summary, verification, sources: [], body };
}

export function indexDocs(library: Library, entries: Doc[]): Doc[] {
  const under = (prefix: string) => entries.filter((doc) => doc.path.startsWith(prefix + "/"));
  const guideIndexes = (["editing", "grading"] as const).map((guide) => {
    const section = chapterSection(guide);
    const summary = `Guide ${guides[section].toLowerCase()} pour DaVinci Resolve, chapitre par chapitre.`;
    return index("/" + section, "Guide " + guides[section], summary, list(under("/" + section)));
  });
  const sources = library.sources
    .map((source) => `- [${source.author}, ${source.title.replace(/[[\]]/g, "")}](${source.url})`)
    .join("\n");
  const effects = library.effects.map(
    (effect) =>
      `- ${link(effect.name, "/effets/" + effect.slug)} (${effect.nameEn}, ${effect.type}, difficulté ${String(effect.difficulty)}, ${effect.studioOnly ? "Studio" : "gratuit"})`,
  );
  const sections = [
    link("Parcours", "/parcours"),
    link("Guide montage", "/montage"),
    link("Guide étalonnage", "/etalonnage"),
    link("Dépannage", "/depannage"),
    link("Se repérer dans Resolve", "/ecran"),
    link("Ateliers", "/ateliers"),
    link("Effets", "/effets"),
    link("Glossaire", "/glossaire"),
    link("Créateurs cités", "/createurs"),
    link("Sources", "/sources"),
    link("Pour les agents", "/agents"),
  ];
  return [
    index(
      "/",
      SITE_CONFIG.name,
      "Montage et étalonnage avec DaVinci Resolve, en français.",
      sections.map((item) => "- " + item).join("\n"),
    ),
    ...guideIndexes,
    index(
      "/ateliers",
      "Ateliers",
      "Projets à faire dans DaVinci Resolve gratuit.",
      list(under("/ateliers")),
    ),
    index("/effets", "Effets", "Catalogue des effets et de leurs recettes.", effects.join("\n")),
    index("/glossaire", "Glossaire", "Termes français et anglais.", list(under("/glossaire"))),
    index("/createurs", "Créateurs", "Qui le site cite.", list(under("/createurs"))),
    index("/sources", "Sources", "Vidéos et documentation étudiées.", sources),
  ];
}
