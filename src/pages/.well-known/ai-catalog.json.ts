import type { APIRoute } from "astro";
import { jsonResponse } from "../../lib/agents/respond";
import { absolute } from "../../lib/agents/urls";
export const prerender = true;

export const GET: APIRoute = () =>
  jsonResponse(
    {
      specVersion: "1.0",
      entries: [
        {
          identifier: `urn:air:${new URL(absolute("/")).hostname}:mcp:guide`,
          type: "application/mcp-server-card+json",
          url: absolute("/mcp/server-card"),
        },
      ],
    },
    "application/ai-catalog+json",
  );
