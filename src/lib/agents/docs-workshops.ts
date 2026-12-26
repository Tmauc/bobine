import type { Library } from "./library";
import type { Doc } from "./markdown";
import { absolute } from "./urls";

const NOTICE = "Atelier rédigé d'après le manuel Resolve 21, pas encore essayé dans le logiciel.";
const bullets = (lines: string[]) => lines.map((line) => "- " + line).join("\n");
const full = (href: string) => (href.startsWith("/") ? absolute(href) : href);

type Item = Library["workshops"][number];

function material({ gear, downloads, shooting }: Item) {
  const files = downloads.map(
    (file) =>
      `[${file.name}](${full(file.file)}) : ${file.format}, ${file.size}, ${file.license}. ${file.terms}`,
  );
  const shots = shooting?.shots.map(
    (shot) => `${shot.name} (${String(shot.seconds)} s) : ${shot.action}`,
  );
  return [
    "## Avant de commencer",
    bullets(gear),
    ...(files.length ? ["## Les fichiers", bullets(files)] : []),
    ...(shots ? ["## La liste des plans", shooting?.intro ?? "", bullets(shots)] : []),
  ];
}

function body(item: Item) {
  const steps = item.steps.map(
    (step, index) =>
      `### ${String(index + 1)}. ${step.title}\n\n${bullets(step.actions)}\n\nTu dois voir : ${step.see}` +
      (step.pages.length ? `\n\nManuel Resolve 21, p. ${step.pages.join(", ")}` : ""),
  );
  return [
    item.result,
    `Durée estimée : ${item.duration}.`,
    ...material(item),
    "## Les étapes",
    ...steps,
    "## Si ça ne marche pas",
    bullets(item.troubleshooting.map(({ problem, fix }) => `${problem} : ${fix}`)),
    "## Juge ton résultat",
    bullets(item.criteria),
    "## Plus difficile",
    `${item.harder.title}. ${item.harder.text}`,
  ].join("\n\n");
}

export function workshopDocs({ workshops }: Library): Doc[] {
  return workshops.map((item) => ({
    path: "/ateliers/" + item.slug,
    kind: "workshop",
    title: item.title,
    summary: item.description,
    updated: item.updated,
    verification: NOTICE,
    sources: item.downloads.map((file) => full(file.page)),
    keywords: ["atelier", "exercice", item.section],
    body: body(item),
  }));
}
