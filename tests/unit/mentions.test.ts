import { describe, expect, it } from "vitest";
import { introducePeople } from "../../src/lib/content/mentions";

const jack = "[Jack l'Éditeur](/createurs/jack-l-editeur)";

describe("introducing quoted people", () => {
  it("names the first mention only, outside source labels and headings", () => {
    const body = "# Jack\n[Jack 0:32](https://example.org) Jack coupe. Puis Jack écoute.";
    expect(introducePeople(body)).toBe(
      `# Jack\n[Jack 0:32](https://example.org) ${jack}, monteur, coupe. Puis Jack écoute.`,
    );
  });

  it("reuses the punctuation that already follows", () => {
    expect(introducePeople("Pour Jack, oui.")).toBe(`Pour ${jack}, monteur, oui.`);
    expect(introducePeople("Demande à Jack.")).toBe(`Demande à ${jack}, monteur.`);
  });

  it("keeps the channel Maxime already mentions", () => {
    expect(introducePeople("Maxime, de Pile et Face, filme. Maxime coupe.")).toBe(
      "Maxime, vidéaste de [Pile et Face](/createurs/pile-et-face), filme. Maxime coupe.",
    );
  });
});
