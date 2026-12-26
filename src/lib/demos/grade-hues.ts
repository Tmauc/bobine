import { circle, layer, white, yellow, type Area } from "./drawing";
import { chromaStroke, pushPoints, type Chroma } from "./grade-maps";
import { above, below, picture, study } from "./grade-study";
import { zones } from "./grade-zones";
import type { Definition, Frame } from "./model";
import { ease } from "./timing";

/** Moves on the vectorscope. */

/** Both vectorscopes, original above and result below, so that the move can be read. */
function vectors(f: Frame, before: CanvasImageSource, zoom = 2) {
  const shared = { kind: "vectorscope", from: picture, zoom } as const;
  f.scope({ ...shared, to: above, source: before, label: "Avant" });
  f.scope({ ...shared, to: below, label: "Après" });
}
function onScope([x, y, w, h]: Area, [cb, cr]: Chroma, zoom = 2) {
  const size = Math.min(w, h) * zoom;
  return [x + w / 2 + cb * size, y + h / 2 - cr * size] as const;
}

const click: Chroma = [-0.03, 0.045];
const blue: Chroma = [0.1, -0.125];
const red: Chroma = [-0.05, 0.17];
const stroke = (t: number) => ease(t, 0.12, 0.34);
const pin = (t: number) => ease(t, 0.46, 0.6);

export const hues: Record<string, Definition> = {
  "grade-spread": study(
    "Un ciel et des rochers presque de la même teinte. Un clic au cœur de la tache du vectorscope repousse les couleurs voisines : le ciel tire vers le jaune, les nuages et la brume vers le violet. La tache du bas s’élargit.",
    "cliffs",
    {
      view: { look: [0.45, 0.55], zoom: 1 },
      grade: (t) => pushPoints(click, 2.1 * ease(t, 0.16, 0.5), 0.075),
      panel(f, before) {
        vectors(f, before);
        const [x, y] = onScope(below, click);
        layer(f.c, () => {
          f.c.strokeStyle = yellow;
          f.c.lineWidth = 4;
          f.c.beginPath();
          f.c.arc(x, y, 9 + 26 * ease(f.t, 0.16, 0.5), 0, Math.PI * 2);
          f.c.stroke();
        });
      },
      step: (t) => (t < 0.16 ? "Avant" : "Push Points"),
    },
  ),
  "grade-recolor": study(
    "La veste bleue vire au rouge, mais le ciel, la rue et les gris se teintent aussi. Une épingle se pose au centre du vectorscope : les gris redeviennent neutres et seule la veste reste rouge.",
    "bridge",
    {
      view: { look: [0.57, 0.35], zoom: 1.1 },
      grade: (t) => chromaStroke({ from: blue, to: red, pin: pin(t), amount: stroke(t) }),
      panel(f, before) {
        vectors(f, before);
        const [x, y] = onScope(below, blue);
        const [endX, endY] = onScope(below, red);
        const { c, t } = f;
        layer(c, () => {
          c.strokeStyle = yellow;
          c.lineWidth = 4;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + (endX - x) * stroke(t), y + (endY - y) * stroke(t));
          c.stroke();
          circle(c, yellow, x + (endX - x) * stroke(t), y + (endY - y) * stroke(t), 8);
          if (pin(t) > 0) circle(c, white, ...onScope(below, [0, 0]), 24 - 14 * pin(t));
        });
      },
      step(t) {
        if (t < 0.12) return "Avant";
        return t < 0.46 ? "Sans épingle" : "Épingle au centre";
      },
      split: [0.74, 300],
      duration: 6,
    },
  ),
  ...zones,
};
