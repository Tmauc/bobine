import { SITE_CONFIG } from "../../config/site";
import { API_VERSION, COLLECTIONS } from "./api";
import { jsonSchema } from "./api-schemas";
import { absolute } from "./urls";

const ok = (description: string, schema: object) => ({
  get: {
    summary: description,
    responses: { "200": { description, content: { "application/json": { schema } } } },
  },
});

export function openApi() {
  const paths = COLLECTIONS.map(
    ([name, description]) =>
      [`/api/v1/${name}.json`, ok(description, { $ref: "#/components/schemas/" + name })] as const,
  );
  return {
    openapi: "3.1.0",
    info: {
      title: SITE_CONFIG.name + ", données publiques",
      version: API_VERSION,
      description: "Fichiers JSON statiques en lecture seule, sans clé.",
    },
    servers: [{ url: absolute("") }],
    paths: {
      "/api/v1/index.json": ok("Liste des collections.", { type: "object" }),
      ...Object.fromEntries(paths),
    },
    components: {
      schemas: Object.fromEntries(
        COLLECTIONS.map(([name]) => {
          const entries = Object.entries(jsonSchema(name)).filter(([key]) => key !== "$schema");
          return [name, Object.fromEntries(entries)];
        }),
      ),
    },
  };
}
