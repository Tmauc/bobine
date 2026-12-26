import { createGradeRenderer, createScopePainter } from "../grade";
import { composeLook, onLook } from "../look/state";
import { PLATE_INPUT, PLATE_LOOK } from "./plate";
import { gradePixels, paintWave, samplePlate } from "./wave";

/** Grade the real log plate live and draw its scopes. Resolves with the split setter. */
export async function mountLive(root: HTMLElement): Promise<(cut: number) => void> {
  const canvas = root.querySelector<HTMLCanvasElement>(".hero-live");
  const vectorscope = root.querySelector<HTMLCanvasElement>(".hero-vector");
  const [logWave, gradedWave] = root.querySelectorAll<HTMLCanvasElement>(".hero-wave canvas");
  if (!canvas?.dataset.plate || !vectorscope || !logWave || !gradedWave)
    throw new Error("Missing hero canvas");
  const plate = new Image();
  plate.src = canvas.dataset.plate;
  await plate.decode();

  const pixels = samplePlate(plate);
  if (pixels) paintWave(logWave, pixels);
  let pending = 0;
  const paintGraded = (look: typeof PLATE_LOOK) => {
    clearTimeout(pending);
    pending = window.setTimeout(() => {
      if (pixels) paintWave(gradedWave, gradePixels(pixels, look));
    }, 60);
  };

  const paint = createScopePainter({ vectorscope });
  const renderer = createGradeRenderer(canvas, {
    ...PLATE_INPUT,
    look: PLATE_LOOK,
    onScopes(frame) {
      paint(frame);
      root.dataset.live = "";
    },
    onContextChange(status) {
      if (status === "lost") delete root.dataset.live;
    },
  });
  renderer.setSource(plate);
  onLook((look) => {
    const next = composeLook(PLATE_LOOK, look);
    renderer.setLook(next);
    paintGraded(next);
  });

  return (cut) => {
    const stage = canvas.getBoundingClientRect();
    renderer.setSplit((cut * root.clientWidth - stage.left) / stage.width);
  };
}
