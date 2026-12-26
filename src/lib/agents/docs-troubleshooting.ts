import { chapterSection } from "../../config/navigation";
import type { Library } from "./library";
import { link, plainMarkdown, type Doc } from "./markdown";

export function troubleshootingDoc({ troubleshooting, chapters }: Library): Doc {
  const byKey = new Map(chapters.map((item) => [`${item.guide}/${String(item.order)}`, item]));
  const problems = troubleshooting.map((item) => {
    const chapter = byKey.get(item.chapter);
    if (!chapter) throw Error("Unknown chapter in a problem: " + item.chapter);
    const path = `/${chapterSection(chapter.guide)}/${chapter.slug}`;
    return [
      `## ${item.problem}`,
      `- Cause la plus probable : ${item.cause}`,
      `- Le geste : ${item.action}`,
      `- Pour vérifier : ${item.check}`,
      `- Sinon : ${item.next}`,
      `- Chapitre : ${link(chapter.title, path)}`,
      ...(item.pages.length ? [`- Manuel Resolve 21, p. ${item.pages.join(", ")}`] : []),
    ]
      .join("\n")
      .replace("\n", "\n\n");
  });
  return {
    path: "/depannage",
    kind: "reference",
    title: "Dépannage",
    summary: "Problèmes courants dans DaVinci Resolve : cause probable, geste, vérification.",
    verification: "Rédigé d'après le manuel Resolve 21 et les chapitres, pas toujours essayé.",
    sources: [],
    keywords: troubleshooting.map(({ problem }) => problem),
    body: plainMarkdown(problems.join("\n\n")),
  };
}
