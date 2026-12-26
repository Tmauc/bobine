import { rect, white } from "./drawing";
import { dose, type Effect } from "./fx";
import type { ShotName } from "./media";
import { define, type Definition, type Frame, type View } from "./model";
import { snap } from "./timing";

/** White divider moving over the picture: the effect is on its right. */
function split(f: Frame, effect: Effect, travel = 0.84) {
  const x = 960 * (1 - snap(f.t, 0.12, 0.62) * travel);
  f.fx(effect, [x, 0, 960 - x, 540]);
  if (x < 958) rect(f.c, white, x - 2, 0, 4, 540);
}

/** A shot whose right part receives the effect. */
export function compare(
  description: string,
  shot: ShotName,
  effect: Effect,
  view: View = {},
): Definition {
  return define(
    description,
    [shot],
    (f) => {
      f.shot(shot, { ...view, zoom: (view.zoom ?? 1.02) + 0.04 * f.t });
      split(f, dose({ ...effect, seed: Math.floor(f.time * 24) }, f.strength));
    },
    { duration: 4, poster: 0.36 },
  );
}
