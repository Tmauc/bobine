import type { APIRoute } from "astro";
import { sha256, tarGz } from "../../../lib/agents/archive";
import { jsonResponse } from "../../../lib/agents/respond";
import { loadSkills } from "../../../lib/agents/skills";
import { absolute } from "../../../lib/agents/urls";
export const prerender = true;

export const GET: APIRoute = async () =>
  jsonResponse({
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: await Promise.all(
      loadSkills().map(async ({ name, description, files }) => ({
        name,
        type: "archive",
        description,
        url: absolute(`/.well-known/agent-skills/${name}.tar.gz`),
        digest: await sha256(await tarGz(files)),
      })),
    ),
  });
