import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { sha256, tarGz } from "../../../src/lib/agents/archive";
import { loadSkills } from "../../../src/lib/agents/skills";

const skills = loadSkills();

describe("skills", () => {
  it("publishes the eight skills of the plan", () => {
    expect(skills.map(({ name }) => name)).toEqual([
      "davinci-color-grading",
      "davinci-editing-coach",
      "edit-review",
      "effect-recipes",
      "export-delivery",
      "resolve-troubleshooting",
      "shot-planning",
      "social-vertical-editing",
    ]);
  });

  it("follows the Agent Skills format and has every section", () => {
    for (const { name, files } of skills) {
      const main = files.find(([file]) => file === "SKILL.md")?.[1] ?? "";
      const meta = parse(/^---\n([\s\S]+?)\n---/.exec(main)?.[1] ?? "") as Record<string, string>;
      expect(meta.name).toBe(name);
      expect(meta.description?.length).toBeLessThanOrEqual(1024);
      expect(main.split("\n").length).toBeLessThan(500);
      for (const part of ["Quand l'utiliser", "Questions", "Procédure", "Limites", "Sources"])
        expect(main, name).toContain("## " + part);
      expect(main).toContain("Entrée :");
      for (const [, target] of main.matchAll(/\]\((references\/[^)]+)\)/g))
        expect(files.map(([file]) => file)).toContain(target);
      for (const [file, text] of files) expect(text, file).not.toContain("{{");
    }
  });

  it("builds archives that the system tar unpacks, always with the same digest", async () => {
    const files = skills[0]?.files ?? [];
    const first = await tarGz(files);
    expect(await sha256(await tarGz(files))).toBe(await sha256(first));
    const folder = mkdtempSync(join(tmpdir(), "skills-"));
    try {
      writeFileSync(join(folder, "a.tar.gz"), first);
      execFileSync("tar", ["-xzf", "a.tar.gz"], { cwd: folder });
      for (const [file, text] of files) expect(readFileSync(join(folder, file), "utf8")).toBe(text);
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});

// The twelve evaluation questions, each with what a right answer cannot do without.
const QUESTIONS: [string, string, string[]][] = [
  ["Export délavé sur Mac", "resolve-troubleshooting", ["ColorSync", "Rec.709 (Scene)", "20.2.2"]],
  [
    "Rushs S-Log3 gris, version gratuite",
    "davinci-color-grading",
    ["S-Log3", "Intermediate", "OUT"],
  ],
  [
    "Réduction de bruit en version gratuite ?",
    "resolve-troubleshooting",
    ["Studio", "Motion Effects"],
  ],
  ["Titre derrière moi, en gratuit", "effect-recipes", ["studioOnly", "reconstructed"]],
  [
    "Vlog qui s'essouffle au milieu",
    "davinci-editing-coach",
    ["question ouverte", "sans la regarder"],
  ],
  ["Relire une intro de 18 secondes", "edit-review", ["sans le son", "timecode"]],
  ["Plans d'un atelier, seul", "shot-planning", ["premier essai raté", "dix secondes"]],
  [
    "16:9 vers Short, place des textes",
    "social-vertical-editing",
    ["672", "Use Vertical Resolution"],
  ],
  ["Export 4K pour YouTube", "export-delivery", ["35 à 45 Mb/s", "AAC"]],
  ["Visages orange", "davinci-color-grading", ["Skin Tone Indicator", "Color Warper"]],
  ["Raccorder deux caméras", "davinci-color-grading", ["groupe par caméra", "Split Screen"]],
  ["Voix couverte par la musique", "davinci-editing-coach", ["ducking", "12 à 20 dB"]],
];

it("holds, for each evaluation question, the facts its answer needs", () => {
  for (const [question, name, facts] of QUESTIONS) {
    const text = skills.find((skill) => skill.name === name)?.files.flatMap(([, body]) => body);
    for (const fact of facts) expect(text?.join("\n"), `${question} : ${fact}`).toContain(fact);
  }
});
