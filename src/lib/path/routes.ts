import { goals, type Goal } from "../../data/goals";
import { listChapters, type Chapter } from "../content/guides";

export type Route = Goal & {
  chapters: (Chapter & { key: string; role: string })[];
  minutes: number;
  section: "montage" | "etalonnage";
};

/** The address of a chapter opened from a route. The canonical address stays the plain one. */
export const stepHref = (slug: string, href: string) => `${href}?parcours=${slug}`;

/** Every route a chapter belongs to, with its place and what follows there. */
export async function stepsOf(href: string) {
  return (await listRoutes()).flatMap((route) => {
    const index = route.chapters.findIndex((item) => item.href === href);
    const chapter = route.chapters[index];
    if (!chapter) return [];
    const next = route.chapters[index + 1];
    return [{ route, number: index + 1, total: route.chapters.length, chapter, next }];
  });
}
export type RouteStep = Awaited<ReturnType<typeof stepsOf>>[number];

/** Each route with its written chapters, in order. */
export async function listRoutes(): Promise<Route[]> {
  const byKey = new Map(
    (await listChapters()).map((item) => [`${item.guide}/${item.order}`, item]),
  );
  return goals.map((goal) => {
    const chapters = goal.steps.flatMap(({ chapter: key, role }) => {
      const found = byKey.get(key);
      return found ? [{ ...found, key, role }] : [];
    });
    const grading = chapters.filter(({ guide }) => guide === "grading").length;
    return {
      ...goal,
      chapters,
      minutes: chapters.reduce((sum, item) => sum + item.minutes, 0),
      section: grading * 2 > chapters.length ? "etalonnage" : "montage",
    };
  });
}
