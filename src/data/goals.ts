import data from "./goals.json" with { type: "json" };

/** Guided routes across both guides. Chapters are "guide/order" and appear once written. */
export interface Goal {
  slug: string;
  title: string;
  text: string;
  audience: string;
  outcomes: string[];
  steps: { chapter: string; role: string }[];
  exercise: { title: string; brief: string; steps: string[]; success: string[] };
}

export const goals: Goal[] = data;
