import { goals, type Goal } from "../../data/goals";
import { listChapters, type Chapter } from "../content/guides";

export type Route = Goal & {
  chapters: (Chapter & { key: string; role: string })[];
  minutes: number;
  section: "montage" | "etalonnage";
};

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
