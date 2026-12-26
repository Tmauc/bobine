import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderChapter } from "../../src/lib/content/chapter";

const root = "src/content/chapters";
const files = readdirSync(root, { recursive: true, encoding: "utf8" }).filter((file) =>
  file.endsWith(".md"),
);
const count = (text: string) => text.split("\\").length - 1;

async function html(body: string) {
  const { parts } = await renderChapter(body);
  return parts.flatMap(({ blocks }) => blocks.map((b) => ("html" in b ? b.html : ""))).join("");
}

describe("chapter Markdown", () => {
  it("shows the backslash key next to a bracket, in bold and in a table", async () => {
    expect(await html("Cmd + \\ (Ctrl + \\).")).toContain("Cmd + \\ (Ctrl + \\).");
    expect(await html("La touche **\\** est là.")).toContain("<strong>\\</strong>");
    expect(await html("| Geste | Touche |\n| --- | --- |\n| Couper | Ctrl + \\ |")).toContain(
      "Ctrl + \\<",
    );
  });

  it("marks the pointer to the following chapters, which a route hides", async () => {
    expect(await html("La suite : [la page Cut](/montage/x).")).toContain('class="chapter-suite"');
    expect(await html("La page Cut.")).not.toContain("chapter-suite");
  });

  it("keeps every backslash of every chapter", async () => {
    expect(files.length).toBeGreaterThan(60);
    for (const file of files) {
      const body = readFileSync(`${root}/${file}`, "utf8").replace(/^---[\s\S]*?\n---\n/, "");
      expect(count(await html(body)), file).toBe(count(body));
    }
  });
});
