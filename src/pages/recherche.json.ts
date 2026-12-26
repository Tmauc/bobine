import type { APIRoute } from "astro";
import { buildSearchIndex } from "../lib/search";
export const prerender = true;

export const GET: APIRoute = async () => Response.json(await buildSearchIndex());
