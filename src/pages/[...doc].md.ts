import type { APIRoute } from "astro";
import { buildDocs } from "../lib/agents/docs";
import { loadLibrary } from "../lib/agents/library";
import { renderDoc, type Doc } from "../lib/agents/markdown";
import { textResponse } from "../lib/agents/respond";
import { markdownPath } from "../lib/agents/urls";
export const prerender = true;

export async function getStaticPaths() {
  return buildDocs(await loadLibrary()).map((doc) => ({
    params: { doc: markdownPath(doc.path).slice(1, -3) },
    props: { doc },
  }));
}

export const GET: APIRoute<{ doc: Doc }> = ({ props }) =>
  textResponse(renderDoc(props.doc), "markdown");
