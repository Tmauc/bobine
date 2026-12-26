import type { APIRoute } from "astro";
import { buildDocs } from "../../lib/agents/docs";
import { loadLibrary } from "../../lib/agents/library";
import { llmsFull, SCOPES } from "../../lib/agents/llms";
import { textResponse } from "../../lib/agents/respond";
export const prerender = true;

export function getStaticPaths() {
  return Object.entries(SCOPES).map(([scope, prefix]) => ({
    params: { scope },
    props: { prefix },
  }));
}

export const GET: APIRoute<{ prefix: string }> = async ({ props }) =>
  textResponse(llmsFull(buildDocs(await loadLibrary()), [props.prefix]), "plain");
