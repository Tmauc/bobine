import { part, parts, readShared, writeShared } from "../dom";
import { cropFrame } from "./formulas";
import { CALCULATORS } from "./list";

export function mount(root: HTMLElement): void {
  const inputs = Array.from(root.querySelectorAll("input"));
  const shared = readShared(root);
  for (const input of inputs) {
    const value = Number(shared.get(input.name) ?? NaN);
    if (value > 0 && value <= Number(input.max)) input.value = String(value);
  }

  function update(block: HTMLElement): void {
    const calculator = CALCULATORS.find(({ id }) => id === block.dataset.calc);
    if (!calculator) return;
    const fields = Array.from(block.querySelectorAll("input"));
    const valid = fields.every((input) => input.valueAsNumber > 0 && input.validity.valid);
    for (const input of fields)
      input.setAttribute(
        "aria-invalid",
        String(!(input.valueAsNumber > 0 && input.validity.valid)),
      );
    const values = Object.fromEntries(fields.map((input) => [input.name, input.valueAsNumber]));
    const result = valid
      ? calculator.run(values)
      : { value: "?", note: "Entre des nombres plus grands que zéro.", formula: "" };
    part(block, "output", HTMLOutputElement).value = result.value;
    part(block, ".calc-note", HTMLElement).textContent = result.note;
    part(block, ".calc-formula", HTMLElement).textContent = result.formula;
    const figure = block.querySelector<HTMLElement>(".calc-frame");
    if (!figure || !valid) return;
    const { width = 1, height = 1, outWidth = 1, outHeight = 1 } = values;
    const frame = cropFrame({ width, height, outWidth, outHeight });
    figure.style.setProperty("--ratio", String(width / height));
    figure.style.setProperty("--w", String(frame.width / width));
    figure.style.setProperty("--h", String(frame.height / height));
  }

  root.addEventListener("input", ({ target }) => {
    const block = target instanceof Element ? target.closest<HTMLElement>("[data-calc]") : null;
    if (!block) return;
    update(block);
    writeShared(root, Object.fromEntries(inputs.map(({ name, value }) => [name, value])));
  });
  parts(root, "[data-calc]").forEach(update);
}
