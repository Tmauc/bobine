import { chapterSection, guides } from "../../config/navigation";
import { introducePeople } from "../content/mentions";
import type { Library } from "./library";
import { outsideLinks, plainMarkdown, type Doc } from "./markdown";

export function chapterDocs({ chapters }: Library): Doc[] {
  return chapters.map((chapter) => {
    const section = chapterSection(chapter.guide);
    return {
      path: `/${section}/${chapter.slug}`,
      kind: "chapter",
      title: chapter.title,
      summary: chapter.description,
      updated: chapter.updated,
      verification:
        "Rédaction du site avec aide d'IA. Les techniques attribuées renvoient à leur source. Les recettes n'ont pas toutes été refaites dans DaVinci Resolve.",
      sources: outsideLinks(chapter.body),
      // Section titles make the search index useful without shipping the full text.
      keywords: [
        guides[section],
        chapter.track,
        ...Array.from(chapter.body.matchAll(/^## (.+)$/gm), (match) => match[1] ?? ""),
      ],
      body: plainMarkdown(introducePeople(chapter.body)),
    };
  });
}
