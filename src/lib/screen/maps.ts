import data from "../../data/screen-maps.json" with { type: "json" };

/** One area of the software. Boxes use our own 100 by 64 grid, never screen pixels. */
export interface Zone {
  id: string;
  /** Name shown by the software in English. */
  en: string;
  fr: string;
  use: string;
  box: number[];
  /** Page of the Resolve 21 reference manual. */
  page: number;
  sketch?: string;
  /** Mac shortcut. The Windows one is derived. */
  keys?: string;
  /** Position in words, where the drawing alone would mislead. */
  spot?: string;
}
export interface ScreenMap {
  id: string;
  section: string;
  name: string;
  title: string;
  summary: string;
  page: number;
  keys?: string;
  zones: Zone[];
}
export interface MapView {
  map: ScreenMap;
  zones: Zone[];
}

export const screenMaps: ScreenMap[] = data;
export const PAGE_NAMES = [
  "Media",
  "Photo",
  "Cut",
  "Edit",
  "Fusion",
  "Color",
  "Fairlight",
  "Deliver",
];
export const MAP_NOTICE =
  "Schéma simplifié, dessiné par nos soins pour Resolve 21. Chez toi, la disposition peut varier.";

export function mapView(page: string, ids: string[]): MapView {
  const map = screenMaps.find(({ id }) => id === page);
  if (!map) throw Error("Unknown screen map: " + page);
  const unknown = ids.find((id) => !map.zones.some((zone) => zone.id === id));
  if (!ids.length || unknown !== undefined)
    throw Error(`Unknown zone on the ${page} map: ${unknown ?? "none given"}`);
  return { map, zones: map.zones.filter(({ id }) => ids.includes(id)) };
}

export const MAP_MARKER = /^::map\{page="([a-z]+)" zones="([a-z,]+)"\}$/gm;

/** The map asked by a `::map{page="..." zones="..."}` marker alone on its line. */
export function mapMarker(raw: string): MapView | undefined {
  const line = raw.trim();
  if (!line.startsWith("::map")) return undefined;
  const [match] = line.matchAll(MAP_MARKER);
  if (match?.[0] !== line) throw Error("Invalid map marker: " + line);
  return mapView(match[1] ?? "", (match[2] ?? "").split(","));
}

export function shortcut(keys: string): string {
  const windows = keys.replace("Cmd", "Ctrl").replace("Option", "Alt");
  return windows === keys ? keys : `${keys} (${windows} sous Windows)`;
}
