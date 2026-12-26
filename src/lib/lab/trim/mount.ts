import { part, parts, readShared, writeShared } from "../dom";
import { decode, encode, GESTURES, START, trim, type Sequence } from "./model";
import { createPlayer } from "./player";
import { createView, SPAN } from "./view";

const STEPS: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
  PageUp: 5,
  PageDown: -5,
  End: SPAN,
  Home: -SPAN,
};

export function mount(root: HTMLElement): void {
  const track = part(root, ".trim-track", HTMLElement);
  const button = part(root, "[data-play]", HTMLButtonElement);
  const view = createView(root);
  const shared = readShared(root);
  let sequence = decode(shared.get("plans"));
  /** The state before the current gesture: what "moves" is measured against. */
  let before = sequence;
  let gesture = GESTURES.find((name) => name === shared.get("geste")) ?? "ripple";

  const player = createPlayer({
    videos: Array.from(root.querySelectorAll("video")),
    onFrame(position, picture) {
      root.toggleAttribute("data-playing", position !== null);
      button.textContent = position === null ? "Lire la séquence" : "Arrêter";
      track.style.setProperty("--at", String((position ?? 0) / SPAN));
      parts(root, ".trim-picture").forEach((node, index) => {
        node.toggleAttribute("data-on-air", position !== null && index === picture);
      });
    },
  });
  player.ready.catch(() => {
    root.dataset.still = "";
  });

  function show(next: Sequence): void {
    sequence = next;
    view.paint(before, sequence);
    player.show(sequence);
  }
  const settle = () => {
    before = sequence;
  };
  const remember = () => {
    writeShared(root, { plans: encode(sequence), geste: gesture });
  };
  const choose = (name: typeof gesture) => {
    gesture = name;
    settle();
    view.choose(name);
    show(sequence);
  };

  for (const handle of view.handles) {
    const id = handle.dataset.handle ?? "";
    let grabbed = 0;
    handle.addEventListener("focus", settle);
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      handle.setPointerCapture(event.pointerId);
      grabbed = event.clientX;
      settle();
      show(sequence);
    });
    handle.addEventListener("pointermove", (event) => {
      if (!handle.hasPointerCapture(event.pointerId)) return;
      const next = trim(before, id, ((event.clientX - grabbed) / track.clientWidth) * SPAN);
      if (encode(next) !== encode(sequence)) show(next);
    });
    handle.addEventListener("lostpointercapture", remember);
    handle.addEventListener("keydown", (event) => {
      const step = STEPS[event.key];
      if (step === undefined) return;
      event.preventDefault();
      show(trim(sequence, id, event.shiftKey ? step * 5 : step));
      remember();
    });
  }

  root.addEventListener("click", ({ target }) => {
    const pressed = target instanceof Element ? target.closest("button") : null;
    const chosen = GESTURES.find((name) => name === pressed?.dataset.gesture);
    if (chosen) choose(chosen);
    if (pressed?.dataset.action === "reset") {
      before = START;
      show(START);
    }
    if (chosen || pressed?.dataset.action === "reset") remember();
    if (pressed === button) player.toggle();
  });
  choose(gesture);
}
