import { white, type Context } from "./drawing";

const faces = {
  display: '"Anybody Variable", sans-serif',
  text: '"Instrument Sans Variable", sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
};
export interface Lettering {
  size?: number;
  color?: string;
  face?: keyof typeof faces;
  weight?: number;
  italic?: boolean;
  align?: CanvasTextAlign;
  /** Extra space between letters, in pixels. */
  spacing?: number;
  /** Anybody can be compressed or stretched like a clip. */
  stretch?: CanvasFontStretch;
  /** Stroke width, to draw the outline only. */
  outline?: number;
  /** Longest line allowed, in pixels. */
  width?: number;
}

export function loadFonts() {
  return Promise.all([
    document.fonts.load('800 60px "Anybody Variable"'),
    document.fonts.load('600 30px "Instrument Sans Variable"'),
  ]);
}

function setFont(c: Context, style: Lettering) {
  const { size = 60, face = "display", weight = 800, italic = false } = style;
  c.font = `${italic ? "italic " : ""}${weight} ${size}px ${faces[face]}`;
  c.fontStretch = style.stretch ?? "normal";
  c.letterSpacing = `${style.spacing ?? (face === "display" ? size * -0.015 : 0)}px`;
  c.textAlign = style.align ?? "center";
  c.textBaseline = "alphabetic";
}

export function measure(c: Context, text: string, style: Lettering = {}) {
  setFont(c, style);
  return c.measureText(text).width;
}

/** Writes one line, `y` being the baseline. */
export function write(c: Context, text: string, x: number, y: number, style: Lettering = {}) {
  setFont(c, style);
  const color = style.color ?? white;
  if (style.outline) {
    c.strokeStyle = color;
    c.lineWidth = style.outline;
    c.lineJoin = "round";
    c.strokeText(text, x, y, style.width);
    return;
  }
  c.fillStyle = color;
  c.fillText(text, x, y, style.width);
}
