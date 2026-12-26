import type { APIRoute } from "astro";
import { SERVER_INFO, SUPPORTED } from "../../lib/agents/mcp/rpc";
import { jsonResponse } from "../../lib/agents/respond";
import { absolute } from "../../lib/agents/urls";
export const prerender = true;

const reverseDns = new URL(absolute("/")).hostname.split(".").reverse().join(".");

export const GET: APIRoute = () =>
  jsonResponse(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
      name: reverseDns + "/guide",
      version: SERVER_INFO.version,
      title: SERVER_INFO.name,
      // The server card schema caps the description at 100 characters.
      description: "Montage et étalonnage sous DaVinci Resolve, en français. Lecture seule.",
      websiteUrl: absolute(""),
      remotes: [
        { type: "streamable-http", url: absolute("/mcp"), supportedProtocolVersions: SUPPORTED },
      ],
    },
    "application/mcp-server-card+json",
  );
