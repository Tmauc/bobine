import type { Look } from "./look";
import { createGradeTransform } from "./pipeline";
import type { GradeOptions } from "./pipeline";

const gridSize = 33;

/** Adobe/IRIDAS cube, encoded RGB in [0, 1], red index changes fastest. */
export function exportCube(look: Look, options: GradeOptions = {}): string {
  const transform = createGradeTransform(look, options);
  const lines = ["LUT_3D_SIZE 33", "DOMAIN_MIN 0 0 0", "DOMAIN_MAX 1 1 1"];
  for (let b = 0; b < gridSize; b++) {
    for (let g = 0; g < gridSize; g++) {
      for (let r = 0; r < gridSize; r++) {
        const input = [r / (gridSize - 1), g / (gridSize - 1), b / (gridSize - 1)] as const;
        lines.push(
          transform(input)
            .map((value) => value.toFixed(7))
            .join(" "),
        );
      }
    }
  }
  return lines.join("\n") + "\n";
}
