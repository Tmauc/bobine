import type { CutoutName } from "./cutouts";
import { layer } from "./drawing";
import type { ShotName } from "./media";
import type { Frame, View } from "./model";

/** Keeps of a treatment only what falls inside a cutout, to lay it over the original. */
export function within(
  f: Frame,
  { shot, mask, view }: { shot: ShotName; mask: CutoutName; view: View },
  paint: (sheet: Frame) => void,
) {
  const subject = f.sheet((sheet) => {
    sheet.shot(shot, { ...view, mask });
  });
  return f.sheet((sheet) => {
    paint(sheet);
    layer(sheet.c, () => {
      sheet.c.globalCompositeOperation = "destination-in";
      sheet.c.drawImage(subject, 0, 0, 960, 540);
    });
  });
}
