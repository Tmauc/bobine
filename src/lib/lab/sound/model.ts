import { decimal } from "../dom";
import type { Piece } from "../audio";

export const FPS = 24;
/** Seconds: the whole excerpt, and the moment the picture changes. */
export const LENGTH = 6;
export const CUT = 3;
/** Furthest shift between sound and picture, in frames. */
export const REACH = 36;
export const PRESETS = { j: -18, straight: 0, l: 18 } as const;
/** The drums run in sync with their own picture, so an early entry uses the sound before it. */
const DRUMS_AT_CUT = 1.8;

export const clampOffset = (frames: number) =>
  Math.min(REACH, Math.max(-REACH, Math.round(frames)));
export const soundCut = (offset: number) => CUT + offset / FPS;

export function piecesFor(offset: number): readonly Piece[] {
  const at = soundCut(offset);
  return [
    { sound: "forest", at: 0, from: 0, length: at, level: 1 },
    {
      sound: "drums",
      at,
      from: DRUMS_AT_CUT + offset / FPS,
      length: LENGTH - at,
      level: 0.9,
    },
  ];
}

/** Position in its own file of the sound heard at a given time. */
export function heardAt(offset: number, time: number) {
  const [forest, drums] = piecesFor(offset);
  const piece = drums && time >= drums.at ? drums : forest;
  return piece ? { sound: piece.sound, time: piece.from + time - piece.at } : undefined;
}

export function describeCut(offset: number): string {
  if (offset === 0)
    return "Coupe franche : l’image et le son changent en même temps. Tu sens la coupe.";
  const count = Math.abs(offset);
  const gap = `${count} image${count > 1 ? "s" : ""}, soit ${decimal(count / FPS, 2)} s,`;
  return offset < 0
    ? `Coupe en J : tu entends les tambours ${gap} avant de voir la décharge. Le son annonce le plan.`
    : `Coupe en L : tu entends encore la forêt ${gap} après avoir quitté son image. Le son retient le plan.`;
}

export function readOffset(text: string | null): number {
  return text && /^-?\d{1,2}$/.test(text) ? clampOffset(Number(text)) : PRESETS.j;
}
