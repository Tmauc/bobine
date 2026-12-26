/** Flash thresholds of WCAG 2.3.1, https://www.w3.org/TR/WCAG22/#dfn-general-flash-and-red-flash-thresholds */
const minLuminanceChange = 0.1;
const maxDarkerLuminance = 0.8;
const minRedChange = 20;
const saturatedRed = 0.8;

/** Three flashes are three pairs of opposing changes. */
export const maxChanges = 6;

interface Grid {
  columns: number;
  rows: number;
  /** Pictures per second. */
  rate: number;
  /** Cells covered by 10 degrees of the visual field. */
  field: readonly [columns: number, rows: number];
}

/** Cells that brighten, or darken, less than 50 ms apart are one change of the area. */
const together = 0.05;

/**
 * Dates every opposing change of one signal, however slow, over the last second. Answers with their
 * number right after a change, positive when the signal went up and negative when it went down.
 */
function follow(isChange: (from: number, to: number) => boolean) {
  let low: number | undefined;
  let high = 0;
  let direction = 0;
  const dates: number[] = [];
  return (value: number, now: number, rate: number) => {
    low ??= high = value;
    if (direction >= 0) high = Math.max(high, value);
    if (direction <= 0) low = Math.min(low, value);
    if (direction <= 0 && value > low && isChange(low, value)) {
      dates.push(now);
      direction = 1;
      high = value;
    } else if (direction >= 0 && value < high && isChange(value, high)) {
      dates.push(now);
      direction = -1;
      low = value;
    }
    while (dates[0] !== undefined && now - dates[0] > rate) dates.shift();
    return now - (dates.at(-1) ?? -rate) <= together * rate ? dates.length * direction : 0;
  };
}

/** Share of the most affected field where the cells just reached a number of changes. */
function densest(
  counts: Int8Array,
  direction: number,
  least: number,
  { columns, rows, field }: Grid,
) {
  const [width, height] = field;
  const sums = new Uint32Array((columns + 1) * (rows + 1));
  const sum = (x: number, y: number) => sums[y * (columns + 1) + x] ?? 0;
  let most = 0;
  for (let y = 1; y <= rows; y++)
    for (let x = 1; x <= columns; x++) {
      const hit = (counts[(y - 1) * columns + x - 1] ?? 0) * direction >= least ? 1 : 0;
      sums[y * (columns + 1) + x] = hit + sum(x - 1, y) + sum(x, y - 1) - sum(x - 1, y - 1);
      if (x < width || y < height) continue;
      const inside =
        sum(x, y) - sum(x - width, y) - sum(x, y - height) + sum(x - width, y - height);
      most = Math.max(most, inside);
    }
  return most / (width * height);
}

/**
 * Takes pictures as cells of linear red, green and blue. Keeps the highest number of opposing
 * changes seen within one second by a quarter of a field at once, as WCAG only adds up the areas
 * that flash concurrently: a detailed picture that moves is not a flash.
 */
export function createFlashCounter(grid: Grid) {
  const cells = Array.from({ length: grid.columns * grid.rows }, () => ({
    luminance: follow((from, to) => to - from >= minLuminanceChange && from < maxDarkerLuminance),
    red: follow((from, to) => to - from > minRedChange),
  }));
  const counts = new Int8Array(cells.length);
  let now = 0;
  let worst = 0;
  let at = 0;
  return {
    add(picture: Float32Array) {
      let most = 0;
      cells.forEach((cell, i) => {
        const r = picture[i * 3] ?? 0;
        const g = picture[i * 3 + 1] ?? 0;
        const b = picture[i * 3 + 2] ?? 0;
        const isRed = r > 0 && r / (r + g + b) >= saturatedRed;
        const light = cell.luminance(0.2126 * r + 0.7152 * g + 0.0722 * b, now, grid.rate);
        const red = cell.red(isRed ? (r - g - b) * 320 : 0, now, grid.rate);
        counts[i] = Math.abs(red) > Math.abs(light) ? red : light;
        most = Math.max(most, Math.abs(red), Math.abs(light));
      });
      const reaches = (changes: number) =>
        most >= changes &&
        Math.max(densest(counts, 1, changes, grid), densest(counts, -1, changes, grid)) >= 0.25;
      while (reaches(worst + 1)) {
        worst++;
        at = now / grid.rate;
      }
      now++;
    },
    /** Highest number of changes in a second, and when it was reached. */
    get result() {
      return { changes: worst, at };
    },
  };
}
