import { describe, expect, it } from "vitest";
import { effectMeta, excerpt, termMeta } from "../../src/lib/seo/meta";

describe("page metadata templates", () => {
  it("keeps whole sentences and never drops the first one", () => {
    expect(excerpt("Un deux. Trois quatre. Cinq six.", 24)).toBe("Un deux. Trois quatre.");
    expect(excerpt("Une phrase bien trop longue.", 5)).toBe("Une phrase bien trop longue.");
    expect(excerpt("En H.264 ou ProRes. Fin.", 10)).toBe("En H.264 ou ProRes.");
  });

  it("states the edition and shortens long names", () => {
    const facts = { summary: "Résumé.", steps: ["a", "b"], studioOnly: true };
    expect(effectMeta({ ...facts, name: "Coupe en J" })).toEqual({
      title: "Coupe en J dans DaVinci Resolve",
      description: "Résumé. 2 étapes dans Resolve, version Studio requise.",
    });
    expect(effectMeta({ ...facts, name: "x".repeat(40) }).title).toBe(
      "x".repeat(40) + " (Resolve)",
    );
  });

  it("adds the English term only when it differs", () => {
    const term = { term: "Coupe en J", termEn: "J-cut", definition: "Le son arrive avant." };
    expect(termMeta(term).title).toBe("Coupe en J (J-cut) : définition");
    expect(termMeta({ ...term, termEn: "coupe en j" }).title).toBe(
      "Coupe en J : définition en montage vidéo",
    );
  });
});
