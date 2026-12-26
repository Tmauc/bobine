import type { StillId } from "./stills";

/** Chapters whose subject a film frame really shows, two frames standing for a cut. */
const frames: Partial<Record<string, readonly StillId[]>> = {
  "editing/3": ["bridge"],
  "editing/4": ["walk", "thomClose"],
  "editing/12": ["descent", "landing"],
  "grading/3": ["houseLog", "house"],
  "grading/8": ["celia", "thom"],
  "grading/15": ["city", "rope"],
};
/** Drawings made for an opening, where no frame fits and no diagram of the chapter tells it. */
const drawings: Partial<Record<string, string>> = {
  "editing/10": "opening-voice-terrain",
  "editing/14": "opening-title-safe",
  "editing/15": "opening-resolve-pages",
  "editing/16": "opening-toolbox",
  "editing/17": "opening-final-pass",
  "editing/18": "opening-practice-steps",
  "editing/19": "opening-jack-cuts",
  "editing/40": "opening-first-export",
  "editing/41": "opening-resolve-21",
  "editing/44": "opening-rights",
  "grading/16": "opening-color-tools",
  "grading/18": "opening-eye-training",
  "grading/19": "opening-chloe-tree",
  "grading/34": "opening-photo-page",
};

export interface Art {
  stills?: readonly StillId[];
  diagram?: string;
}

/** What opens a chapter: honest frames, else its drawing, else its first diagram, else a flat. */
export function chapterArt(key: string, body = ""): Art {
  if (frames[key]) return { stills: frames[key] };
  return { diagram: drawings[key] ?? /\(diagram:([\w-]+)\)/.exec(body)?.[1] };
}
