/** Filter the wall in place: a tile stays when it matches every chosen value. */
export function mountEffectFilters(): void {
  const form = document.querySelector<HTMLFormElement>("#filters");
  const count = document.querySelector("#count");
  const tiles = document.querySelectorAll<HTMLElement>("#effects li");
  if (!form || !count) return;

  const filter = () => {
    const chosen = Array.from(new FormData(form)).filter(([, value]) => value !== "");
    let total = 0;
    for (const tile of tiles) {
      tile.hidden = chosen.some(([key, value]) => tile.dataset[key] !== value);
      if (!tile.hidden) total++;
    }
    count.textContent =
      total === 0 ? "Aucun effet, retire un filtre" : `${total} effet${total > 1 ? "s" : ""}`;
  };
  form.addEventListener("input", filter);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  form.addEventListener("reset", () => {
    requestAnimationFrame(filter);
    // The row scrolls on a phone: the active choice, the first one, comes back in view.
    form.querySelector(".filter-types")?.scrollTo({ left: 0 });
  });
  filter();
}
