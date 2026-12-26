type Kind<T extends Element> = new () => T;

/** Find a part of the module or stop: a missing part is a markup mistake. */
export function part<T extends Element>(root: ParentNode, selector: string, kind: Kind<T>): T {
  const found = root.querySelector(selector);
  if (!(found instanceof kind)) throw new Error("Missing part: " + selector);
  return found;
}

export function parts(root: ParentNode, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

/** Mark one button of a group as the active one. */
export function press(buttons: readonly HTMLElement[], active: (button: HTMLElement) => boolean) {
  for (const button of buttons) button.setAttribute("aria-pressed", String(active(button)));
}

/** The address keeps the settings on the module's own page only, never inside a chapter. */
export function readShared(root: HTMLElement): URLSearchParams {
  return new URLSearchParams(root.dataset.share === undefined ? "" : location.search);
}

export function writeShared(root: HTMLElement, values: Record<string, string>): void {
  if (root.dataset.share === undefined) return;
  history.replaceState(history.state, "", "?" + new URLSearchParams(values).toString());
}

export const signed = (value: number, digits = 0) =>
  (value > 0 ? "+" : value < 0 ? "−" : "") + decimal(Math.abs(value), digits);

export const decimal = (value: number, digits: number) =>
  value.toLocaleString("fr-FR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
