import type { APIRoute } from "astro";
import { textResponse } from "../../lib/agents/respond";
import { loadSkills } from "../../lib/agents/skills";
export const prerender = true;

export function getStaticPaths() {
  return loadSkills().flatMap(({ name, files }) =>
    files.map(([file, text]) => ({
      params: { file: `${name}/${file.replace(/\.md$/, "")}` },
      props: { text },
    })),
  );
}

export const GET: APIRoute<{ text: string }> = ({ props }) => textResponse(props.text, "markdown");
