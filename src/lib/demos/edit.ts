import { clip, type Area } from "./drawing";
import type { ShotName } from "./media";
import { define, type Definition, type Frame } from "./model";
import { cutIndex, drawTimeline, timelineTop, type Cut, type Sequence } from "./timeline";

export interface Edit extends Sequence {
  /** Painted over the picture. The area is the visible part of the program. */
  overlay?: (f: Frame, area: Area, cut: number) => void;
  poster?: number;
}

/** Paints the current shot of a sequence. */
function program(f: Frame, cuts: readonly Cut[], area: Area) {
  const cut = cuts[cutIndex(cuts, f.time)];
  if (!cut?.shot) return;
  const elapsed = Math.max(0, f.time - cut.start);
  f.shot(cut.shot, {
    ...cut,
    area,
    at: (cut.at ?? 0) + (cut.hold ? 0 : elapsed),
    zoom: (cut.zoom ?? 1) + (cut.push ?? 0.015) * elapsed,
  });
}

/** A demo made of shots and sounds on a timeline, shown under the resulting picture. */
export function edit(description: string, options: Edit): Definition {
  const { cuts, length, overlay, poster, sounds } = options;
  const sources = new Set<ShotName>();
  for (const { shot } of cuts) if (shot) sources.add(shot);
  const area: Area = [0, 0, 960, timelineTop(options)];
  return define(
    description,
    [...sources],
    (f) => {
      program(f, cuts, area);
      if (overlay)
        clip(f.c, ...area, () => {
          overlay(f, area, cutIndex(cuts, f.time));
        });
      drawTimeline(f, options);
    },
    { duration: length, poster: poster ?? 0.5, sounds },
  );
}
