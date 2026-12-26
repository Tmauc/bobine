import type { Look } from "../../grade/look";
import { createGradeTransform } from "../../grade/pipeline";
import { MARKS } from "./exercises";

export interface MarkRequest {
  image: ImageData;
  look: Look;
  mark: keyof typeof MARKS;
  colour: number[];
}

export function colourMarks({ image, look, mark, colour }: MarkRequest): ImageData {
  const { data } = image;
  const grade = createGradeTransform(look);
  const match = MARKS[mark];
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = grade([
      (data[i] ?? 0) / 255,
      (data[i + 1] ?? 0) / 255,
      (data[i + 2] ?? 0) / 255,
    ]);
    const on = match([Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]);
    data[i] = on ? (colour[0] ?? 0) : 0;
    data[i + 1] = on ? (colour[1] ?? 0) : 0;
    data[i + 2] = on ? (colour[2] ?? 0) : 0;
    data[i + 3] = on ? 255 : 0;
  }
  return image;
}
