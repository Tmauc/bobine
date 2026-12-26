import { describe, expect, it } from "vitest";
import { globSync, readFileSync } from "node:fs";
import { homeChapter, teachers } from "../../src/lib/content/effect-homes";
import { mentions, rank } from "../../src/lib/content/links";

describe("internal links", () => {
  it("finds terms whatever the accents, case and plural", () => {
    const found = mentions(
      [{ id: "page", text: "Des Nœuds en série : la coupe en J, deux coupes en j." }],
      [
        { id: "j", names: ["Coupe en J", "J-cut"] },
        { id: "serie", names: ["Nœud en série (série)", "Serial node"] },
        { id: "lut", names: ["LUT", "Look-up table"] },
      ],
    );
    expect(found.get("page")).toEqual(new Map([["j", 2]]));
  });

  it("ranks the closest subject first", () => {
    const ranked = rank(
      [{ id: "effect", text: "fondu audio entre deux sons" }],
      [
        { id: "color", text: "balance des blancs et contraste" },
        { id: "sound", text: "mixer les sons avec un fondu audio" },
      ],
    );
    expect(ranked.get("effect")?.[0]?.id).toBe("sound");
  });

  it("links an effect to a chapter that teaches it, or to none", () => {
    const hardware = { id: "/montage/choisir-son-materiel", score: 0.3 };
    const music = { id: "/montage/musique-et-sound-design", score: 0.2 };
    expect(homeChapter("son", [hardware, music])).toBe(music);
    expect(homeChapter("son", [hardware, { ...music, score: 0.02 }])).toBeUndefined();
    const titles = { id: "/montage/textes-et-habillage", score: 0.02 };
    expect(homeChapter("texte", [hardware, titles])).toBe(titles);
  });

  it("only names existing chapters and covers every type of effect", () => {
    const chapters = globSync("src/content/chapters/*/*.md").map((file) => {
      const slug = /^slug: "?([\w-]+)"?$/m.exec(readFileSync(file, "utf8"))?.[1] ?? "";
      return `/${file.split("/").at(-2) ?? ""}/${slug}`;
    });
    expect(chapters).toEqual(expect.arrayContaining(Object.values(teachers).flat()));
    const types = globSync("src/content/effects/*.json").map(
      (file) => /"type": "(\w+)"/.exec(readFileSync(file, "utf8"))?.[1],
    );
    expect(Object.keys(teachers).sort()).toEqual([...new Set(types)].sort());
  });
});
