import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { apiPayloads, COLLECTIONS } from "../../../src/lib/agents/api";
import { envelope, jsonSchema } from "../../../src/lib/agents/api-schemas";
import { buildDocs } from "../../../src/lib/agents/docs";
import { loadLibrary } from "../../../src/lib/agents/library";
import { llmsFull, llmsIndex } from "../../../src/lib/agents/llms";
import { renderDoc } from "../../../src/lib/agents/markdown";
import { openApi } from "../../../src/lib/agents/openapi";
import { loadSkills } from "../../../src/lib/agents/skills";
import { absolute, markdownPath, markdownTwin } from "../../../src/lib/agents/urls";

const library = await loadLibrary();
const docs = buildDocs(library);
const published = new Set(docs.map((doc) => absolute(markdownPath(doc.path))));
for (const { name, files } of loadSkills())
  for (const [file] of files) published.add(absolute(`/skills/${name}/${file}`));

describe("markdown twins", () => {
  it("has one unique file per page", () => {
    expect(new Set(docs.map((doc) => markdownPath(doc.path))).size).toBe(docs.length);
    expect(docs.length).toBeGreaterThan(library.effects.length + library.chapters.length);
  });

  it("writes a parsable frontmatter and no site-only syntax", () => {
    for (const doc of docs) {
      const file = renderDoc(doc);
      const head = /^---\n([\s\S]+?)\n---\n/.exec(file)?.[1] ?? "";
      expect(parse(head)).toMatchObject({ title: doc.title, sources: doc.sources });
      expect(file).not.toMatch(/\(diagram:|::lab\{|\]\(\//);
    }
  });

  it("only links to Markdown files that exist", () => {
    const texts = [llmsIndex(), ...docs.map(renderDoc)];
    for (const text of texts)
      for (const [, target] of text.matchAll(/\]\((https:\/\/bobine[^)#]+\.md)/g))
        expect(published).toContain(target);
  });

  it("knows which HTML pages have a twin", () => {
    expect(markdownTwin("/")).toBe("/index.md");
    expect(markdownTwin("/effets/grille-22")).toBe("/effets/grille-22.md");
    for (const path of ["/labo", "/droits", "/admin", "/effets/a/b"])
      expect(markdownTwin(path)).toBeUndefined();
  });

  it("keeps the full text to guides and glossary", () => {
    const full = llmsFull(docs);
    expect(full).toContain(absolute("/montage/penser-comme-un-monteur"));
    expect(full).not.toContain(`url: "${absolute("/effets/")}`);
  });
});

describe("api", () => {
  const payloads = apiPayloads(library, docs);

  it("publishes payloads that match their own schemas", () => {
    for (const [name] of COLLECTIONS) {
      expect(envelope(name).safeParse(payloads[name]).error).toBeUndefined();
      expect(jsonSchema(name)).toMatchObject({ type: "object", additionalProperties: false });
    }
    expect(openApi().openapi).toBe("3.1.0");
    expect(JSON.stringify(openApi())).toContain("#/components/schemas/effects");
  });

  it("serves no chapter body and points every page to a published file", () => {
    expect(JSON.stringify(payloads.chapters)).not.toContain('"body"');
    const search = envelope("search").parse(payloads.search);
    for (const item of search.items)
      if ("markdownUrl" in item) expect(published).toContain(item.markdownUrl);
  });
});
