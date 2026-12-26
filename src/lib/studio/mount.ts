import { matches } from "./areas";

/** Filters the function table as the reader types. The address keeps the search. */
export function mountFeatureTable(): void {
  const form = document.querySelector<HTMLFormElement>("#feature-filters");
  const count = document.querySelector<HTMLElement>("#feature-count");
  const empty = document.querySelector<HTMLElement>("#feature-empty");
  if (!form || !count || !empty) return;
  const rows = [...document.querySelectorAll<HTMLElement>("#features tbody tr")];

  function update(): void {
    if (!form || !count || !empty) return;
    const data = new FormData(form);
    const value = (name: string) => {
      const entry = data.get(name);
      return typeof entry === "string" ? entry : "";
    };
    const filter = { query: value("q"), area: value("area"), version: value("version") };
    let shown = 0;
    for (const row of rows) {
      row.hidden = !matches(row.dataset, filter);
      if (!row.hidden) shown++;
    }
    count.textContent = `${shown} ${shown > 1 ? "fonctions" : "fonction"}`;
    empty.hidden = shown > 0;
  }

  // Folded on a phone, where the table is very long, unless the address asks for a function.
  const fold = document.querySelector<HTMLDetailsElement>("#feature-details");
  if (fold) {
    fold.open = Boolean(location.search) || matchMedia("(min-width: 60rem)").matches;
    fold.dataset.ready = "";
  }

  const query = form.querySelector<HTMLInputElement>('input[name="q"]');
  if (query) query.value = new URLSearchParams(location.search).get("q") ?? "";
  form.addEventListener("input", update);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  form.addEventListener("reset", () => {
    setTimeout(update);
  });
  update();
}
