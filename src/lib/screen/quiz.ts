interface Entry {
  zone: Element;
  /** Text that names the zone for a screen reader. */
  spoken: Element | null;
  /** Accessible name outside the exercise: it would give the answer away. */
  label: string;
  name: string;
  use: string;
}

function readEntries(root: HTMLElement): Entry[] {
  return Array.from(root.querySelectorAll(".map-zone"), (zone) => {
    const item = document.getElementById(zone.getAttribute("href")?.slice(1) ?? "");
    const text = (selector: string) => item?.querySelector(selector)?.textContent.trim() ?? "";
    const spoken = zone.querySelector(".map-spoken");
    return {
      zone,
      spoken,
      label: spoken?.textContent ?? "",
      name: `${text("a")} (${text("p span")})`,
      use: text("p + p"),
    };
  });
}

function shuffle<T>(list: T[]): T[] {
  return list
    .map((value) => ({ value, key: Math.random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ value }) => value);
}

/** "Où est... ?": a name is given, the reader shows the zone, and a miss says what was touched. */
export function mountQuiz(root: HTMLElement): void {
  const panel = root.querySelector<HTMLElement>(".screen-exercise");
  const button = panel?.querySelector("button");
  const ask = panel?.querySelector(".screen-ask");
  const verdict = panel?.querySelector(".screen-verdict");
  if (!panel || !button || !ask || !verdict) return;
  const entries = readEntries(root);
  const start = button.textContent;
  let left: Entry[] = [];
  let first = 0;
  let missed = false;

  const hideNames = (on: boolean) => {
    root.toggleAttribute("data-quiz", on);
    for (const { zone, spoken, label } of entries) {
      zone.removeAttribute("data-found");
      zone.removeAttribute("data-wrong");
      if (spoken) spoken.textContent = on ? zone.getAttribute("data-place") : label;
      if (on) zone.setAttribute("role", "button");
      else zone.removeAttribute("role");
    }
  };
  const next = () => {
    missed = false;
    const [target] = left;
    if (target) ask.textContent = `Où est… ? ${target.name}`;
    else {
      ask.textContent = `Terminé : ${first} sur ${entries.length} du premier coup.`;
      button.textContent = "Revoir les noms";
    }
  };
  const answer = (touched: Entry) => {
    const [target] = left;
    if (!target) return;
    for (const { zone } of entries) zone.removeAttribute("data-wrong");
    if (touched !== target) {
      missed = true;
      touched.zone.setAttribute("data-wrong", "");
      verdict.textContent = `Pas là. Ici, c’est ${touched.name}. ${touched.use}`;
      return;
    }
    if (!missed) first++;
    target.zone.setAttribute("data-found", "");
    if (target.spoken) target.spoken.textContent = target.label;
    verdict.textContent = `Oui. ${target.use}`;
    left = left.slice(1);
    next();
  };

  button.addEventListener("click", () => {
    const on = !root.hasAttribute("data-quiz");
    hideNames(on);
    verdict.textContent = "";
    ask.textContent = "";
    button.textContent = on ? "Arrêter l’exercice" : start;
    first = 0;
    left = on ? shuffle(entries) : [];
    if (on) next();
  });
  const touch = (event: Event) => {
    if (!root.hasAttribute("data-quiz") || !(event.target instanceof Element)) return;
    const zone = event.target.closest(".map-zone");
    const entry = entries.find((item) => item.zone === zone);
    if (!entry) return;
    event.preventDefault();
    answer(entry);
  };
  root.addEventListener("click", touch);
  root.addEventListener("keydown", (event) => {
    if (event.key === " ") touch(event);
  });
  panel.hidden = false;
}
