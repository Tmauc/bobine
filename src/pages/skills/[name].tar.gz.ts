import type { APIRoute } from "astro";
import { gzipResponse, tarGz } from "../../lib/agents/archive";
import { ARCHIVE_NAME, loadSkills, type Skill } from "../../lib/agents/skills";
export const prerender = true;

export function getStaticPaths() {
  const skills = loadSkills();
  return [
    ...skills.map((skill) => ({ params: { name: skill.name }, props: { skills: [skill] } })),
    { params: { name: ARCHIVE_NAME }, props: { skills } },
  ];
}

// One folder per skill, so that the archive unpacks straight into a skills directory.
export const GET: APIRoute<{ skills: Skill[] }> = async ({ props }) =>
  gzipResponse(
    await tarGz(
      props.skills.flatMap(({ name, files }) =>
        files.map(([file, text]): [string, string] => [`${name}/${file}`, text]),
      ),
    ),
  );
