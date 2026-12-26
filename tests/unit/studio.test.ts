import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import freeWays from "../../src/data/studio-free-ways.json" with { type: "json" };
import { areaOf, matches, mentionsStudio } from "../../src/lib/studio/areas";

const folder = new URL("../../src/content/resolve-features/", import.meta.url);
const availability = new Map(
  readdirSync(folder).map((file) => {
    const data = JSON.parse(readFileSync(new URL(file, folder), "utf8")) as {
      availability: string;
    };
    return [file.replace(".json", ""), data.availability];
  }),
);

describe("free or Studio", () => {
  it("places a function on the Resolve page its manual part describes", () => {
    expect(areaOf("audio-classification", 428)).toBe("media");
    expect(areaOf("color-warper", 3272)).toBe("color");
    expect(areaOf("film-grain", 3629)).toBe("fx");
    expect(areaOf("voice-isolation", 3837)).toBe("fairlight");
    expect(areaOf("speed-warp", 6)).toBe("edit");
  });

  it("offers a free way only for functions that need Studio", () => {
    for (const id of Object.keys(freeWays)) expect(availability.get(id), id).toBe("studio");
  });

  it("filters on every word, the page and the version", () => {
    const row = { text: "reduction de bruit temporelle", area: "color", version: "studio" };
    expect(matches(row, { query: "Réduction bruit", area: "color", version: "" })).toBe(true);
    expect(matches(row, { query: "bruit", area: "edit", version: "" })).toBe(false);
    expect(matches(row, { query: "", area: "", version: "free" })).toBe(false);
  });

  it("tells the paid version from a recording studio", () => {
    expect(mentionsStudio("Magic Mask est réservé à **Studio**.")).toBe(true);
    expect(mentionsStudio("un boîtier UltraStudio, Google Earth Studio, les studios")).toBe(false);
  });
});
