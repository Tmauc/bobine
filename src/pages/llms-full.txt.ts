import type { APIRoute } from "astro";
import { buildDocs } from "../lib/agents/docs";
import { loadLibrary } from "../lib/agents/library";
import { llmsFull } from "../lib/agents/llms";
import { textResponse } from "../lib/agents/respond";
export const prerender = true;

export const GET: APIRoute = async () =>
  textResponse(llmsFull(buildDocs(await loadLibrary())), "plain");
