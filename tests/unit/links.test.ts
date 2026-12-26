import { describe, expect, it } from "vitest";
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
});
