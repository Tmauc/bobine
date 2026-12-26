import { fold } from "../search/match";

export const areas = {
  media: "Media",
  cut: "Cut",
  edit: "Edit",
  fusion: "Fusion",
  color: "Color",
  fx: "Effets Resolve FX",
  fairlight: "Fairlight",
  deliver: "Deliver",
  project: "Projet et réglages",
} as const;
export type Area = keyof typeof areas;

/** First page of each part of the version 21 manual, read from its running headers. */
const PARTS: readonly (readonly [number, Area])[] = [
  [352, "media"],
  [590, "project"],
  [654, "cut"],
  [814, "edit"],
  [1318, "fusion"],
  [3085, "color"],
  [3595, "fx"],
  [3815, "fairlight"],
  [4171, "deliver"],
  [4253, "project"],
];

/** Functions cited from Blackmagic's Studio list, whose page numbers are not manual pages. */
const FROM_LIST: Partial<Record<string, Area>> = {
  "analyzing-for-people": "media",
  "speed-warp": "edit",
  "nvidia-rtx-video-hdr": "project",
};

/** The Resolve page where a function lives, from the part of the manual that describes it. */
export function areaOf(id: string, manualPage: number): Area {
  return FROM_LIST[id] ?? PARTS.findLast(([first]) => manualPage >= first)?.[1] ?? "project";
}

/** True when a text talks about the paid version, not a recording studio or another product. */
export const mentionsStudio = (text: string) => /(?<!Earth )\bStudio\b/.test(text);

export interface Filter {
  query: string;
  area: string;
  version: string;
}

/** True when a table row, described by its data attributes, survives the filter. */
export function matches(
  row: { text?: string; area?: string; version?: string },
  { query, area, version }: Filter,
): boolean {
  if (area && row.area !== area) return false;
  if (version && row.version !== version) return false;
  return fold(query)
    .split(/\s+/)
    .every((word) => (row.text ?? "").includes(word));
}
