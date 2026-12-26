import type { APIRoute } from "astro";
import { apiUrl } from "../../lib/agents/api";
import { jsonResponse } from "../../lib/agents/respond";
import { absolute } from "../../lib/agents/urls";
export const prerender = true;

export const GET: APIRoute = () =>
  jsonResponse(
    {
      linkset: [
        {
          anchor: apiUrl("index"),
          "service-desc": [{ href: apiUrl("openapi"), type: "application/json" }],
          "service-doc": [{ href: absolute("/agents"), type: "text/html" }],
        },
      ],
    },
    "application/linkset+json",
  );
