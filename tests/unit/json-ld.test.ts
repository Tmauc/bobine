import { describe, expect, it } from "vitest";
import { buildSiteJsonLd, type PageSubject } from "../../src/lib/seo/jsonLd";

function graph(path: string, subject?: PageSubject) {
  const json = buildSiteJsonLd("https://site.test", "fr", path, "Titre", "Description", subject);
  return JSON.stringify(json);
}

describe("structured data", () => {
  it("describes the trail and the article of a detail page", () => {
    const json = graph("/montage/le-rythme", { heading: "Le rythme", type: "TechArticle" });
    expect(json).toContain('"position":3,"name":"Le rythme"');
    expect(json).toContain('"@type":"TechArticle"');
    expect(json).not.toMatch(/"author"|datePublished|dateModified/);
  });

  it("stops at the rubric on an index page and adds nothing on the home page", () => {
    expect(graph("/effets")).toContain('"position":2,"name":"Effets"');
    expect(graph("/effets")).not.toContain('"position":3');
    expect(graph("/")).not.toContain("BreadcrumbList");
  });
});
