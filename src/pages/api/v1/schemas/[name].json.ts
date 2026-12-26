import type { APIRoute } from "astro";
import { COLLECTIONS } from "../../../../lib/agents/api";
import { jsonSchema, type CollectionName } from "../../../../lib/agents/api-schemas";
import { jsonResponse } from "../../../../lib/agents/respond";
export const prerender = true;

export function getStaticPaths() {
  return COLLECTIONS.map(([name]) => ({ params: { name } }));
}

export const GET: APIRoute = ({ params }) =>
  jsonResponse(jsonSchema(params.name as CollectionName), "application/schema+json");
