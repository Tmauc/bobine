import { search, type SearchEntry } from "./match";

const LIMIT = 40;

/** Search page: the index loads once, results follow the typing and the address keeps the query. */
export function mountSearch(): void {
  const input = document.querySelector<HTMLInputElement>("#search-input");
  const list = document.querySelector<HTMLElement>("#search-results");
  const status = document.querySelector<HTMLElement>("#search-status");
  const row = document.querySelector<HTMLTemplateElement>("#search-row");
  if (!input || !list || !status || !row) return;
  let entries: SearchEntry[] = [];

  function draw({ section, kind, title, text, href }: SearchEntry): Node {
    const copy = row?.content.cloneNode(true) as DocumentFragment;
    const link = copy.querySelector("a");
    const fill = (selector: string, value: string) => {
      const target = copy.querySelector(selector);
      if (target) target.textContent = value;
    };
    if (link) {
      link.href = href;
      link.dataset.section = section;
    }
    fill("b", title);
    fill("small", kind);
    fill("p", text);
    return copy;
  }

  function update(): void {
    if (!input || !list || !status) return;
    const query = input.value.trim();
    const found = search(entries, query);
    list.replaceChildren(...found.slice(0, LIMIT).map(draw));
    const count = found.length > LIMIT ? `Les ${LIMIT} premiers sur ${found.length}` : found.length;
    status.textContent = !query
      ? "Un terme en français ou en anglais, un effet, un chapitre."
      : found.length
        ? `${count} ${found.length > 1 ? "résultats" : "résultat"}`
        : "Rien trouvé. Essaie un mot plus court, ou le terme anglais.";
    const url = query ? "?q=" + encodeURIComponent(query) : location.pathname;
    history.replaceState(null, "", url);
  }

  input.value = new URLSearchParams(location.search).get("q") ?? "";
  input.addEventListener("input", update);
  fetch("/recherche.json")
    .then((response) => response.json())
    .then((data: SearchEntry[]) => {
      entries = data;
      update();
    })
    .catch(() => {
      status.textContent = "La recherche n’a pas pu se charger. Recharge la page.";
    });
}
