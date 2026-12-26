import { chapterDocs } from "./docs-chapters";
import { effectDocs } from "./docs-effects";
import { creatorDocs, termDocs } from "./docs-entries";
import { featuresDoc } from "./docs-features";
import { indexDocs } from "./docs-indexes";
import { agentsDoc } from "./guide";
import { routeDocs } from "./docs-routes";
import { screenDoc } from "./docs-screen";
import type { Library } from "./library";
import type { Doc } from "./markdown";
import { troubleshootingDoc } from "./docs-troubleshooting";
import { workshopDocs } from "./docs-workshops";

/** Every Markdown file the site publishes. */
export function buildDocs(library: Library): Doc[] {
  const entries = [
    ...chapterDocs(library),
    ...workshopDocs(library),
    ...effectDocs(library),
    ...termDocs(library),
    ...creatorDocs(library),
  ];
  const pages = [agentsDoc(), featuresDoc(library), troubleshootingDoc(library), screenDoc()];
  return [...indexDocs(library, entries), ...pages, ...routeDocs(library), ...entries];
}
