const AXIS = [50, 75, 100, 125, 150];

/** Width axis (50 to 150) at which a word fills `target`, from its widths measured along AXIS. */
export function axisFor(widths: readonly number[], target: number): number {
  for (let i = 1; i < AXIS.length; i++) {
    const [low = 0, high = 0] = [widths[i - 1], widths[i]];
    const [from = 50, to = 150] = [AXIS[i - 1], AXIS[i]];
    if (target <= low) return from;
    if (target < high) return from + ((target - low) / (high - low)) * (to - from);
  }
  return 150;
}

/** A word that stretches like a clip: measured once per layout, then fitted without reflow reads. */
export function createStretch(word: HTMLElement) {
  let widths: number[] = [];
  const set = (axis: number) => {
    word.style.fontStretch = `${axis.toFixed(2)}%`;
  };
  return {
    measure(): void {
      widths = AXIS.map((axis) => {
        set(axis);
        return word.getBoundingClientRect().width;
      });
    },
    get narrowest(): number {
      return widths[0] ?? 0;
    },
    fit(width: number): void {
      set(axisFor(widths, width));
    },
  };
}
