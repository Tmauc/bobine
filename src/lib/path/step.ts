import { setDone, watchDone } from "./progress";

/** Opened from a route, a chapter shows its place there, its tick box and the next step. */
export function mountStep(): void {
  const slug = new URLSearchParams(location.search).get("parcours");
  const parts = [...document.querySelectorAll<HTMLElement>("[data-path]")].filter(
    ({ dataset }) => dataset.path === slug,
  );
  if (!slug || !parts.length) return;
  for (const part of parts) part.hidden = false;
  const own = document.querySelector<HTMLElement>("#guide-next");
  if (own) own.hidden = true;

  const key = parts.find(({ dataset }) => dataset.key)?.dataset.key;
  const box = parts
    .map((part) => part.querySelector<HTMLInputElement>('input[type="checkbox"]'))
    .find(Boolean);
  if (!key || !box) return;
  watchDone(slug, (done) => {
    box.checked = done.includes(key);
  });
  box.addEventListener("change", () => {
    setDone(slug, key, box.checked);
  });
}
