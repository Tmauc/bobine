import { part, parts, readShared, writeShared } from "../dom";
import { mountHandle } from "../drag";
import { decode, encode, GESTURES, START, trim, type Sequence } from "./model";
import { createPlayer } from "./player";
import { createView, SPAN } from "./view";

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
    handle.addEventListener("focus", settle);
    mountHandle(handle, {
      track,
      grab() {
        settle();
        show(sequence);
      },
      drag(fraction) {
        const next = trim(before, id, fraction * SPAN);
        if (encode(next) !== encode(sequence)) show(next);
      },
      step(count) {
        show(trim(sequence, id, count));
      },
      done: remember,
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
