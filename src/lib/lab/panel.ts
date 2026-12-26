import { LOOK_LIMITS, type Look } from "../grade";
import { inside, toLook, toWheel, type Wheel } from "./wheel";

const TONES = ["lift", "gamma", "gain"] as const;
const SCALARS = ["contrast", "saturation", "temperature", "tint"] as const;

function input(root: ParentNode, name: string): HTMLInputElement {
  const found = root.querySelector<HTMLInputElement>(`input[name="${name}"]`);
  if (!found) throw new Error("Missing control: " + name);
  return found;
}

function clampAll(values: readonly number[], [min, max]: readonly [number, number]) {
  return values.map((value) => Math.min(max, Math.max(min, value))) as [number, number, number];
}

/** Bind wheels and sliders to a look. `show` moves the controls, `change` reports a gesture. */
export function mountPanel(root: HTMLElement, change: (look: Look) => void) {
  let look: Look | undefined;

  const wheels = TONES.map((tone) => {
    const box = root.querySelector<HTMLElement>(`[data-wheel="${tone}"]`);
    const pad = box?.querySelector<HTMLElement>(".wheel-pad");
    if (!box || !pad) throw new Error("Missing wheel: " + tone);
    const fields = [input(box, "x"), input(box, "y"), input(box, "level")] as const;

    function apply(wheel: Wheel): void {
      if (look) change({ ...look, [tone]: clampAll(toLook(tone, wheel), LOOK_LIMITS[tone]) });
    }
    function read(): Wheel {
      const [x = 0, y = 0, level = 0] = fields.map((field) => field.valueAsNumber);
      return { ...inside(x, y), level };
    }
    function drag(event: PointerEvent): void {
      if (!pad) return;
      const { left, top, width, height } = pad.getBoundingClientRect();
      const x = ((event.clientX - left) / width) * 2 - 1;
      const y = 1 - ((event.clientY - top) / height) * 2;
      apply({ ...inside(x, y), level: read().level });
    }
    box.addEventListener("input", () => {
      apply(read());
    });
    pad.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      pad.setPointerCapture(event.pointerId);
      drag(event);
    });
    pad.addEventListener("pointermove", (event) => {
      if (pad.hasPointerCapture(event.pointerId)) drag(event);
    });
    pad.addEventListener("dblclick", () => {
      apply({ x: 0, y: 0, level: read().level });
    });

    return (next: Look) => {
      const wheel = toWheel(tone, next);
      box.style.setProperty("--x", String(wheel.x));
      box.style.setProperty("--y", String(wheel.y));
      [wheel.x, wheel.y, wheel.level].forEach((value, index) => {
        const field = fields[index];
        if (field) field.value = value.toFixed(3);
      });
    };
  });

  const sliders = SCALARS.map((name) => {
    const field = input(root, name);
    const output = root.querySelector<HTMLOutputElement>(`output[for="${field.id}"]`);
    field.addEventListener("input", () => {
      if (look) change({ ...look, [name]: field.valueAsNumber });
    });
    return (next: Look) => {
      field.value = String(next[name]);
      if (output) output.value = next[name].toFixed(2).replace(".", ",");
    };
  });

  return {
    show(next: Look): void {
      look = next;
      for (const update of [...wheels, ...sliders]) update(next);
    },
  };
}
