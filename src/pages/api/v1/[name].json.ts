import type { APIRoute } from "astro";
import { apiPayloads } from "../../../lib/agents/api";
import { buildDocs } from "../../../lib/agents/docs";
import { loadLibrary } from "../../../lib/agents/library";
import { openApi } from "../../../lib/agents/openapi";
import { jsonResponse } from "../../../lib/agents/respond";
export const prerender = true;

export async function getStaticPaths() {
  const library = await loadLibrary();
  const payloads = { ...apiPayloads(library, buildDocs(library)), openapi: openApi() };
  return Object.entries(payloads).map(([name, payload]) => ({
    params: { name },
    props: { payload },
  }));
}

export const GET: APIRoute<{ payload: object }> = ({ props }) => jsonResponse(props.payload);
