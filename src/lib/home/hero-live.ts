import { createGradeRenderer, readLook } from "../grade";
import { isNeutral } from "../look/state";
import { PLATE_INPUT, PLATE_LOOK } from "./plate";

/** The visitor's own look, graded live from the log plate over the finished picture. */
export function mountLive(root: HTMLElement, before: HTMLImageElement) {
  const canvas = root.querySelector<HTMLCanvasElement>(".hero-live");
  if (!canvas) throw new Error("Missing hero canvas");
  // Same file as the visible picture, but a plain image reports its real pixel size.
  const plate = new Image();
  plate.src = before.currentSrc;
  const renderer = createGradeRenderer(canvas, {
    ...PLATE_INPUT,
    look: PLATE_LOOK,
    onScopes() {
      if (plate.complete && !isNeutral(readLook())) root.dataset.live = "";
    },
    onContextChange(status) {
      if (status === "lost") delete root.dataset.live;
    },
  });
  renderer.setSource(plate);
  return renderer;
}
