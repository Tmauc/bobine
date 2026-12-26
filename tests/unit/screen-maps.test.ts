import { describe, expect, it } from "vitest";
import { renderChapter } from "../../src/lib/content/chapter";
import { plainMarkdown } from "../../src/lib/agents/markdown";
import { layLabel } from "../../src/lib/screen/label";
import { mapMarker, mapView, screenMaps, shortcut } from "../../src/lib/screen/maps";
import { place } from "../../src/lib/screen/place";
import { sketch } from "../../src/lib/screen/sketch";

const MARKER = '::map{page="color" zones="scopes,nodes"}';

describe("screen maps", () => {
  it.each(screenMaps.map((map) => [map.id, map] as const))(
    "%s fills its plan without overlap, and every name fits its zone",
    (id, { zones }) => {
      expect(new Set(zones.map(({ id }) => id)).size).toBe(zones.length);
      for (const zone of zones) {
        const { x, y, w, h, lines, rest } = layLabel(zone);
        expect(x + w).toBeLessThanOrEqual(1000.5);
        expect(y + h).toBeLessThanOrEqual(640);
        for (const line of lines) expect(line.y).toBeLessThan(y + h);
        expect(() => sketch(zone.sketch, rest)).not.toThrow();
        expect(zone.use + zone.fr).not.toMatch(/[;–—]/);
      }
      const at = (px: number, py: number) =>
        zones.filter(
          ({ box: [x = 0, y = 0, w = 0, h = 0] }) => px > x && px < x + w && py > y && py < y + h,
        ).length;
      // The folded palette row leaves gaps after its centre and right groups.
      const full = id === "palettes" ? 32 : 64;
      for (let x = 0.5; x < 100; x++) for (let y = 0.5; y < full; y++) expect(at(x, y)).toBe(1);
    },
  );

  it("says where a zone is in words", () => {
    const [scopes, nodes] = ["scopes", "nodes"].map((id) => mapView("color", [id]).zones[0]);
    expect(scopes && place(scopes)).toBe("en bas à droite");
    expect(nodes && place(nodes)).toBe("en haut à droite");
    expect(shortcut("Cmd + 9")).toBe("Cmd + 9 (Ctrl + 9 sous Windows)");
    expect(shortcut("Q")).toBe("Q");
  });

  it("refuses an unknown page, an unknown zone and a malformed marker", () => {
    expect(() => mapView("colour", ["scopes"])).toThrow();
    expect(() => mapView("color", ["scope"])).toThrow();
    expect(() => mapMarker('::map{page="color"}')).toThrow();
    expect(mapMarker("Un paragraphe.")).toBeUndefined();
  });

  it("turns a marker into a block on the page and into text for agents", async () => {
    const { parts } = await renderChapter(`Avant.\n\n${MARKER}\n\nAprès.`);
    const [before, block, after] = parts[0]?.blocks ?? [];
    expect(before).toHaveProperty("html");
    expect(block).toMatchObject({ screen: { zones: [{ id: "nodes" }, { id: "scopes" }] } });
    expect(after).toHaveProperty("html");
    const text = plainMarkdown(`Avant.\n\n${MARKER}\n\nAprès.`);
    expect(text).toContain("- **Scopes** (outils de mesure), en bas à droite.");
    expect(text).not.toContain("::map");
  });
});
