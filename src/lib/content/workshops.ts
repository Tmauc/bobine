import { getCollection } from "astro:content";
import { listChapters, type Chapter } from "./guides";

export const LEVELS = ["Pour débuter", "Niveau intermédiaire", "Niveau avancé"];

/** Workshops in teaching order, each step carrying the chapter it points to. */
export async function listWorkshops() {
  const chapters = new Map(
    (await listChapters()).map((chapter) => [`${chapter.guide}/${chapter.order}`, chapter]),
  );
  const chapter = (key: string): Chapter => {
    const found = chapters.get(key);
    if (!found) throw Error("Unknown chapter in a workshop: " + key);
    return found;
  };
  return (await getCollection("workshops"))
    .map(({ id, data }) => {
      const steps = data.steps.map((step) => ({
        ...step,
        chapter: step.chapter ? chapter(step.chapter) : undefined,
      }));
      return {
        ...data,
        steps,
        href: "/ateliers/" + data.slug,
        // Drawn for its subject in src/diagrams, named after the workshop file.
        drawing: "workshop-" + id,
        chapters: [...new Set(steps.flatMap((step) => step.chapter?.href ?? []))],
      };
    })
    .sort((a, b) => a.order - b.order);
}
export type Workshop = Awaited<ReturnType<typeof listWorkshops>>[number];
