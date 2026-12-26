import { edit } from "./edit";
import type { Effect } from "./fx";
import type { Definition } from "./model";
import { run, take } from "./shots-kit";

const night: Effect = {
  exposure: 0.75,
  gain: [0.45, 0.65, 1.05],
  saturation: 0.6,
  contrast: 1.2,
  vignette: 0.5,
};

/** Sequences ordered by light, color or shape. */

export const palettes: Record<string, Definition> = {
  "structure-day-night": edit(
    "Des plans de jour très clairs et des plans de nuit sombres alternent à chaque coupe.",
    {
      length: 4.8,
      cuts: run(["river", "towers", "dunes", "pagoda", "cliff", "forest"], 0, 0.8),
      overlay: (f, area, cut) => {
        if (cut % 2) f.fx(night, area);
      },
      poster: 0.3,
    },
  ),
  "structure-dusk": edit(
    "Les plans se suivent du plus clair au plus sombre, de la fin du jour à la nuit noire.",
    {
      length: 5.2,
      cuts: run(["dunes", "cliffs", "dusk", "towers"], 0, 1.3),
      overlay: (f, area, cut) => {
        const dark = [0, 0.1, 0.1, 0.4][cut] ?? 0;
        f.fx({ exposure: 1 - 0.62 * dark, gain: [1 - 0.3 * dark, 1 - 0.15 * dark, 1] }, area);
      },
      poster: 0.6,
    },
  ),
  "structure-colors": edit(
    "Trois plans froids, puis trois plans chauds : les images sont rangées par couleur dominante.",
    {
      length: 5.4,
      cuts: run(["dusk", "forest", "lake", "dunes", "sunset", "lantern"], 0, 0.9),
      notes: [
        { from: 0, to: 2.7, text: "Bloc froid" },
        { from: 2.7, to: 5.4, text: "Bloc chaud" },
      ],
      poster: 0.4,
    },
  ),
  "structure-contrast": edit(
    "Une coupe franche passe d’une ville vue d’avion la nuit à un désert en plein soleil. Le choc vient de l’écart de lumière.",
    {
      length: 3.6,
      cuts: [take("nightFlight", 0), take("dunes", 1.8)],
      overlay: (f, area, cut) => {
        f.fx(cut ? { exposure: 1.12 } : { ...night, exposure: 0.85 }, area);
      },
      notes: [{ from: 1.8, to: 3.6, text: "Du noir au plein jour" }],
      poster: 0.55,
    },
  ),
  "structure-same-color": edit(
    "Trois lieux différents partagent la même lumière dorée. La couleur commune relie les plans à travers les coupes.",
    {
      length: 3.6,
      cuts: run(["cliffs", "sunset", "wingSunset"], 0, 1.2),
      overlay: (f, area) => {
        f.fx({ gain: [1.1, 0.94, 0.68], contrast: 1.1 }, area);
      },
      notes: [{ from: 0, to: 3.6, text: "Une même lumière dorée" }],
    },
  ),
};
