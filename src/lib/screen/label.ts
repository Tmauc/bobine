import type { Zone } from "./maps";

const LINE = 26;
const PAD = 14;
const EDGE = 8;
const BESIDE = 52;
const EN = 12.2;
const FR = 9.6;

function wrap(text: string, room: number): string[] | undefined {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    if (word.length > room) return undefined;
    const longer = `${lines.at(-1) ?? ""} ${word}`;
    if (lines.length && longer.length <= room) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

/** Lays a zone's two names out in its box, in drawing units. What does not fit stays in the list. */
export function layLabel({ en, fr, box }: Pick<Zone, "en" | "fr" | "box">) {
  const [x = 0, y = 0, w = 0, h = 0] = box.map((value) => value * 10);
  const rows = Math.floor((h - 10) / LINE);
  const beside = wrap(en, (w - BESIDE - EDGE) / EN);
  const left = beside ? BESIDE : PAD;
  const first = beside ? 0 : 1;
  const names = beside ?? wrap(en, (w - PAD - EDGE) / EN) ?? [];
  const fits = first + names.length <= rows ? names : [];
  const extra = fits.length ? (wrap(fr, (w - left - EDGE) / FR) ?? []) : [];
  const french = first + fits.length + extra.length <= rows ? extra : [];
  const lines = [...fits, ...french].map((text, index) => ({
    text,
    main: index < fits.length,
    x: x + left,
    y: y + 31 + (first + index) * LINE,
  }));
  const top = y + 44 + Math.max(0, first + lines.length - 1) * LINE;
  const rest = { x: x + PAD, y: top, w: w - 2 * PAD, h: y + h - PAD - top };
  return { x, y, w, h, lines, rest };
}
