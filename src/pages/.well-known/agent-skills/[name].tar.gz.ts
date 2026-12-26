import type { APIRoute } from "astro";
import { gzipResponse, tarGz } from "../../../lib/agents/archive";
import { loadSkills, type Skill } from "../../../lib/agents/skills";
export const prerender = true;

export function getStaticPaths() {
  return loadSkills().map((skill) => ({ params: { name: skill.name }, props: { skill } }));
}

// The discovery draft wants SKILL.md at the root of the archive.
export const GET: APIRoute<{ skill: Skill }> = async ({ props }) =>
  gzipResponse(await tarGz(props.skill.files));
