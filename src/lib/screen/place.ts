import type { MapView, Zone } from "./maps";

/** Where a zone sits, in words: for screen readers, the exercise and the Markdown files. */
export function place({ id, box, spot }: Pick<Zone, "id" | "box" | "spot">): string {
  if (spot) return spot;
  if (id === "toolbar") return "tout en haut";
  if (id === "pages") return "tout en bas";
  const [x = 0, y = 0, w = 0, h = 0] = box;
  const middle = y + h / 2;
  const across = x + w / 2;
  const row = middle < 22 ? "en haut" : middle > 42 ? "en bas" : "à mi-hauteur";
  if (w >= 75) return row + ", sur presque toute la largeur";
  const column = across < 36 ? "à gauche" : across > 64 ? "à droite" : "au centre";
  return h >= 40 ? column + ", sur presque toute la hauteur" : `${row} ${column}`;
}

/** The same map without a drawing. */
export function describeZones({ zones }: Pick<MapView, "zones">): string {
  return zones
    .map(
      (zone) =>
        `- **${zone.en}** (${zone.fr.toLowerCase()}), ${place(zone)}. ${zone.use}` +
        (zone.keys ? ` Raccourci : ${zone.keys}.` : "") +
        ` Manuel Resolve 21, p. ${String(zone.page)}.`,
    )
    .join("\n");
}
