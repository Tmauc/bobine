import type { APIRoute } from "astro";
import { llmsIndex } from "../lib/agents/llms";
import { textResponse } from "../lib/agents/respond";
export const prerender = true;

export const GET: APIRoute = () => textResponse(llmsIndex(), "plain");
