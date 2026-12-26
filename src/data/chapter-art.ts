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
/** Their only diagram already opens another chapter. */
const plain = new Set(["editing/19", "grading/19"]);

export interface Art {
  stills?: readonly StillId[];
  diagram?: string;
}

/** What opens a chapter: honest frames, else its first diagram, else nothing but a flat. */
export function chapterArt(key: string, body = ""): Art {
  if (frames[key]) return { stills: frames[key] };
  return { diagram: plain.has(key) ? undefined : /\(diagram:([\w-]+)\)/.exec(body)?.[1] };
}
