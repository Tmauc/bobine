import { readDone, writeDone } from "./progress";

/** Ticked chapters of a route. Nothing is stored until the reader ticks one. */
export function mountProgress(): void {
  const root = document.querySelector<HTMLElement>("[data-route]");
  const count = root?.querySelector<HTMLElement>("#route-count");
  const clear = root?.querySelector<HTMLButtonElement>("#route-clear");
  if (!root || !count || !clear) return;
  const slug = root.dataset.route ?? "";
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];

  function paint(): void {
    if (!root || !count || !clear) return;
    const done = boxes.filter((box) => box.checked);
    count.textContent = `${done.length} sur ${boxes.length} ${root.dataset.unit ?? "chapitres lus"}`;
    clear.disabled = done.length === 0;
    for (const box of boxes)
      root.querySelector(`[data-clip="${box.value}"]`)?.toggleAttribute("data-done", box.checked);
  }

  const saved = new Set(readDone(slug));
  for (const box of boxes) {
    box.checked = saved.has(box.value);
    box.disabled = false;
    box.addEventListener("change", () => {
      writeDone(
        slug,
        boxes.filter((item) => item.checked).map((item) => item.value),
      );
      paint();
    });
  }
  clear.addEventListener("click", () => {
    for (const box of boxes) box.checked = false;
    writeDone(slug, []);
    paint();
    boxes[0]?.focus();
  });
  paint();
}
