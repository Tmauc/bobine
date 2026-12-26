import { decimal, part, parts, press, signed } from "../dom";
import {
  compare,
  duration,
  FPS,
  HANDLES,
  reach,
  START,
  startOf,
  total,
  type Sequence,
} from "./model";

/** Frames across the full width of the track: every rush laid out whole. */
export const SPAN = START.reduce((sum, shot) => sum + shot.length, 0);

const images = (count: number) => `${Math.abs(count)} image${Math.abs(count) > 1 ? "s" : ""}`;
const seconds = (frames: number) => decimal(frames / FPS, 2) + " s";

function place(node: HTMLElement | undefined, from: number, size: number): void {
  node?.style.setProperty("--from", String(from / SPAN));
  node?.style.setProperty("--size", String(size / SPAN));
}

/** Say in words what a gesture did to one shot. */
export function describe(before: Sequence, after: Sequence, index: number): string {
  const { moved, longer, first, last } = compare(before, after, index);
  const facts: string[] = [];
  if (moved) facts.push(`${moved > 0 ? "recule" : "avance"} de ${images(moved)}`);
  if (longer) facts.push(`${longer > 0 ? "s’allonge" : "raccourcit"} de ${images(longer)}`);
  if (!longer && first && last) facts.push("montre un autre passage du rush");
  return facts.length ? facts.join(" et ") : "ne bouge pas";
}

export function createView(root: HTMLElement) {
  const clips = parts(root, ".trim-track .trim-clip");
  const ghosts = parts(root, ".trim-before i");
  const rushes = parts(root, ".trim-rush");
  const pictures = parts(root, ".trim-picture");
  const notes = parts(root, ".trim-notes span");
  const lengths = parts(root, ".trim-notes small");
  const handles = parts(root, "[data-handle]");
  const gestures = parts(root, "[data-gesture]");
  const summary = part(root, ".trim-total", HTMLElement);

  function paintHandle(handle: HTMLElement, before: Sequence, sequence: Sequence): void {
    const [name = "", index = "0", edge] = (handle.dataset.handle ?? "").split("-");
    const shot = Number(index);
    const from = startOf(sequence, shot);
    const size = duration(sequence[shot] ?? { length: 0, in: 0, out: 0 });
    const cut = name === "roll" || edge === "out" ? from + size : from;
    place(handle, name === "slip" || name === "slide" ? from : cut, size);
    const { min, max } = reach(before, handle.dataset.handle ?? "");
    const delta = shiftOf(before, sequence, handle.dataset.handle ?? "");
    handle.setAttribute("aria-valuemin", String(min));
    handle.setAttribute("aria-valuemax", String(max));
    handle.setAttribute("aria-valuenow", String(delta));
    handle.setAttribute(
      "aria-valuetext",
      `${signed(delta)} images. Durée totale ${seconds(total(sequence))}`,
    );
  }

  return {
    handles,
    paint(before: Sequence, sequence: Sequence): void {
      sequence.forEach((shot, index) => {
        place(clips[index], startOf(sequence, index), duration(shot));
        const old = before[index];
        if (old) place(ghosts[index], startOf(before, index), duration(old));
        place(rushes[index], shot.in, duration(shot));
        rushes[index]?.style.setProperty("--length", String(shot.length / SPAN));
        const note = notes[index];
        if (note) note.textContent = describe(before, sequence, index);
        const length = lengths[index];
        if (length) length.textContent = seconds(duration(shot));
      });
      const changed = [
        compare(before, sequence, 0).last,
        compare(before, sequence, 1).first,
        compare(before, sequence, 1).last,
        compare(before, sequence, 2).first,
      ];
      pictures.forEach((picture, index) => {
        picture.toggleAttribute("data-changed", changed[index]);
      });
      for (const handle of handles) paintHandle(handle, before, sequence);
      const difference = total(sequence) - total(before);
      summary.textContent =
        `Durée totale ${seconds(total(sequence))}` +
        (difference ? `, soit ${signed(difference)} images` : ", inchangée");
      root.toggleAttribute("data-changed", before !== sequence);
    },
    choose(gesture: string): void {
      root.dataset.gesture = gesture;
      press(gestures, (button) => button.dataset.gesture === gesture);
      for (const handle of handles) {
        handle.hidden = !handle.dataset.handle?.startsWith(gesture + "-");
      }
      for (const help of parts(root, "[data-help]")) help.hidden = help.dataset.help !== gesture;
    },
  };
}

/** Read back how far a handle went, from the first edge it drives. */
function shiftOf(before: Sequence, after: Sequence, handle: string): number {
  const [first] = HANDLES[handle] ?? [];
  if (!first) return 0;
  const [from, to] = [before[first.shot], after[first.shot]];
  return from && to ? (to[first.edge] - from[first.edge]) * first.sign : 0;
}
