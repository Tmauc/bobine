import { getCollection } from "astro:content";
import { marked } from "marked";
import { listChapters } from "./guides";
import { typeset } from "./typeset";

/** Our own text: menu names in italics, links to other pages of the site. */
const inline = (text: string) => marked.parseInline(typeset(text), { async: false });

/** Every problem in order, ready to print, with the chapter that explains it. */
export async function listProblems() {
  const chapters = new Map(
    (await listChapters()).map((chapter) => [`${chapter.guide}/${chapter.order}`, chapter]),
  );
  return (await getCollection("troubleshooting"))
    .map(({ data }) => {
      const chapter = chapters.get(data.chapter);
      if (!chapter) throw Error("Unknown chapter in a problem: " + data.chapter);
      return {
        ...data,
        href: "/depannage#" + data.slug,
        problem: typeset(data.problem),
        cause: inline(data.cause),
        action: inline(data.action),
        check: inline(data.check),
        next: inline(data.next),
        chapter,
      };
    })
    .sort((a, b) => a.order - b.order);
}
