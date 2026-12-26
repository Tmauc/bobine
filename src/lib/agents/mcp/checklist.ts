import type { Input } from "./inputs";
import { collection, page, type Read } from "./library";
import { rank } from "./rank";

/** The checklists written in the chapters closest to the topic. */
export async function critiqueChecklist(read: Read, { topic }: Input<"critique_checklist">) {
  const index = (await collection(read, "search")).filter((item) => item.kind === "chapter");
  const ranked = rank(index, topic, (item) => [
    [item.title, 5],
    [item.keywords.join(" "), 3],
    [item.summary, 2],
  ]);
  const found: string[] = [];
  for (const item of ranked.slice(0, 6)) {
    const content = await page(read, item.markdownUrl);
    const boxes = content?.match(/^\s*[-*] \[ \] .+$/gm);
    if (boxes) found.push(`## ${item.title}\n${item.markdownUrl}\n${boxes.join("\n")}`);
    if (found.length === 2) break;
  }
  return (
    found.join("\n\n") || "Aucune liste de contrôle trouvée pour ce sujet. Essaie l'outil search."
  );
}
