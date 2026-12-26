import { SITE_CONFIG } from "../../config/site";
import { absolute } from "./urls";

const sources = import.meta.glob<string>("../../content/skills/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const fill = (text: string) =>
  text.replaceAll("{{site}}", absolute("")).replaceAll("{{name}}", SITE_CONFIG.name);

export interface Skill {
  name: string;
  description: string;
  /** Path inside the skill folder, and content. */
  files: [string, string][];
}

export const ARCHIVE_NAME = SITE_CONFIG.id + "-skills";

/** Skill folders, with the site address and name filled in. */
export function loadSkills(): Skill[] {
  const byName = new Map<string, [string, string][]>();
  for (const [path, text] of Object.entries(sources)) {
    const [, name = "", file = ""] = /\/skills\/([^/]+)\/(.+)$/.exec(path) ?? [];
    byName.set(name, [...(byName.get(name) ?? []), [file, fill(text)]]);
  }
  return Array.from(byName, ([name, files]) => {
    const main = files.find(([file]) => file === "SKILL.md")?.[1] ?? "";
    // The value is a double-quoted string: YAML and JSON read it the same way.
    const quoted = /^description: (".+")$/m.exec(main)?.[1];
    const description = quoted && (JSON.parse(quoted) as string);
    if (!description) throw Error("Skill without SKILL.md or description: " + name);
    return { name, description, files: files.sort(([a], [b]) => a.localeCompare(b)) };
  }).sort((a, b) => a.name.localeCompare(b.name));
}
