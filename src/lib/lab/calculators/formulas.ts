import { decimal } from "../dom";

/** Numbers as people write them on set: no useless zeros, a comma, no gap inside 1920. */
const plain = (value: number, digits = 2) =>
  value.toLocaleString("fr-FR", { maximumFractionDigits: digits, useGrouping: false });

export interface Result {
  readonly value: string;
  /** One sentence that puts the number to use. */
  readonly note: string;
  /** The formula with the numbers of the moment. */
  readonly formula: string;
}
type Values<Name extends string> = Record<Name, number>;

export const shutterTime = (fps: number, angle: number) => angle / (360 * fps);
export const shutterAngle = (fps: number, speed: number) => (360 * fps) / speed;
export const ndStops = (measured: number, wanted: number) => Math.log2(measured / wanted);
/** Decimal gigabytes, as printed on cards and drives. */
export const gigabytes = (bitrate: number, minutes: number) => (bitrate * 60 * minutes) / 8 / 1000;

export function cropFrame({ width, height, outWidth, outHeight }: Values<CropField>) {
  const scale = Math.min(width / outWidth, height / outHeight);
  return { width: outWidth * scale, height: outHeight * scale, zoom: 1 / scale };
}
type CropField = "width" | "height" | "outWidth" | "outHeight";

export function shutter({ fps, angle, speed }: Values<"fps" | "angle" | "speed">): Result {
  const denominator = 1 / shutterTime(fps, angle);
  return {
    value: `1/${plain(denominator, 1)} s`,
    note: `Dans l’autre sens, à 1/${plain(speed, 1)} s l’angle vaut ${plain(shutterAngle(fps, speed), 1)}°.`,
    formula: `Temps = angle ÷ (360 × cadence) = ${plain(angle)} ÷ (360 × ${plain(fps, 3)})`,
  };
}

export function nd({ measured, wanted }: Values<"measured" | "wanted">): Result {
  const stops = ndStops(measured, wanted);
  const formula = `Diaphs = log₂(${plain(measured)} ÷ ${plain(wanted)}) = ${decimal(stops, 1)}. Densité = 0,3 × diaphs = ${decimal(0.3 * stops, 1)}`;
  if (stops < 0.5)
    return {
      value: "Pas de filtre",
      note:
        stops <= 0
          ? "La vitesse voulue laisse entrer moins de lumière que la mesure, ou autant : un filtre assombrirait encore l’image."
          : "L’écart est de moins d’un demi-diaph. Ferme un peu l’ouverture.",
      formula,
    };
  const whole = Math.max(1, Math.floor(stops + 0.05));
  const rest = stops - whole;
  return {
    value: `ND${2 ** whole}`,
    note:
      rest > 0.05
        ? `Il retire ${plain(whole)} diaph${whole > 1 ? "s" : ""}. Rattrape les ${decimal(rest, 1)} qui restent avec l’ouverture.`
        : `Il retire ${plain(whole)} diaph${whole > 1 ? "s" : ""}, juste ce qu’il faut.`,
    formula,
  };
}

export function weight({ bitrate, minutes }: Values<"bitrate" | "minutes">): Result {
  const size = gigabytes(bitrate, minutes);
  return {
    value: size >= 1000 ? `${plain(size / 1000)} To` : `${plain(size)} Go`,
    note: `Une heure pèse ${plain(gigabytes(bitrate, 60))} Go. Une carte de 128 Go tient ${plain((128 * 8000) / bitrate / 60, 0)} minutes.`,
    formula: `Go = débit × 60 × minutes ÷ 8 ÷ 1000 = ${plain(bitrate)} × 60 × ${plain(minutes)} ÷ 8 ÷ 1000`,
  };
}

export function slowMotion({
  filmed,
  timeline,
  take,
}: Values<"filmed" | "timeline" | "take">): Result {
  const factor = filmed / timeline;
  const speed = 100 / factor;
  const effect =
    factor > 1
      ? `un ralenti ${plain(factor)} fois plus lent`
      : factor < 1
        ? "un accéléré"
        : "la vitesse normale";
  return {
    value: `${plain(take * factor)} s`,
    note: `C’est ${effect}, soit une vitesse de ${plain(speed, 1)} % si chaque image filmée est montrée une fois.`,
    formula: `Durée = durée filmée × cadence filmée ÷ cadence de la timeline = ${plain(take)} × ${plain(filmed, 3)} ÷ ${plain(timeline, 3)}`,
  };
}

export function crop(values: Values<CropField>): Result {
  const frame = cropFrame(values);
  const zoom = frame.zoom * 100;
  return {
    value: `${plain(frame.width, 0)} × ${plain(frame.height, 0)} px`,
    note:
      zoom > 100.5
        ? `Ce cadre est plus petit que ta sortie : l’image est agrandie à ${plain(zoom, 0)} %.`
        : `Ce cadre contient assez de pixels. Tu peux encore zoomer jusqu’à ${plain(10000 / zoom, 0)} % sans agrandir l’image.`,
    formula: `Échelle = le plus petit de ${plain(values.width)} ÷ ${plain(values.outWidth)} et ${plain(values.height)} ÷ ${plain(values.outHeight)} = ${plain(1 / frame.zoom, 3)}`,
  };
}
