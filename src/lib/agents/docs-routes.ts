import { chapterSection } from "../../config/navigation";
import { goals, type Goal } from "../../data/goals";
import type { Library } from "./library";
import { link, type Doc } from "./markdown";

const verification = "Parcours composé par le site à partir de ses chapitres.";
const bullets = (lines: string[]) => lines.map((line) => "- " + line).join("\n");

function steps({ chapters }: Library, goal: Goal) {
  return goal.steps.map(({ chapter: key, role }, index) => {
    const found = chapters.find((item) => `${item.guide}/${String(item.order)}` === key);
    if (!found) throw Error("Unknown chapter in route: " + key);
    const path = `/${chapterSection(found.guide)}/${found.slug}`;
    return `${String(index + 1)}. ${link(found.title, path)} : ${role}`;
  });
}

function routeDoc(library: Library, goal: Goal): Doc {
  const { exercise } = goal;
  const body = [
    goal.audience,
    "## À la fin, tu sauras",
    bullets(goal.outcomes),
    "## Le parcours",
    steps(library, goal).join("\n"),
    "## Exercice final : " + exercise.title,
    exercise.brief,
    bullets(exercise.steps),
    "## C’est réussi si",
    bullets(exercise.success),
  ].join("\n\n");
  const path = "/parcours/" + goal.slug;
  return {
    path,
    kind: "reference",
    title: goal.title,
    summary: goal.text,
    verification,
    sources: [],
    body,
  };
}

/** The guided routes and their list, as Markdown. */
export function routeDocs(library: Library): Doc[] {
  const list = goals.map(
    (goal) => `- ${link(goal.title, "/parcours/" + goal.slug)} : ${goal.text}`,
  );
  const index: Doc = {
    path: "/parcours",
    kind: "index",
    title: "Parcours",
    summary: "Des chapitres dans l’ordre, selon ce que tu veux faire, avec un exercice final.",
    verification,
    sources: [],
    body: list.join("\n"),
  };
  return [index, ...goals.map((goal) => routeDoc(library, goal))];
}
