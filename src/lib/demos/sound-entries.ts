import { edit } from "./edit";
import type { Definition } from "./model";
import { ambience, effect, music, run, take, voice } from "./shots-kit";

/** Sounds entering or leaving at a chosen moment. */

export const entries: Record<string, Definition> = {
  "sound-ambience-first": edit(
    "On entend d’abord le lieu, sans musique. La musique n’entre qu’ensuite, sur une coupe.",
    {
      length: 5.4,
      cuts: [
        take("river", 0),
        take("cliff", 1.4),
        ...run(["sunset", "towers", "garden", "dunes"], 3),
      ],
      sounds: [
        music(3, 5.4),
        ambience(0, 3.3, [
          [0, 0.9],
          [2.8, 0.9],
          [3.3, 0],
        ]),
      ],
      notes: [{ from: 0, to: 3, text: "Sons réels seuls" }],
      poster: 0.45,
    },
  ),
  "sound-voice-first": edit(
    "Une courte phrase lance la vidéo sur un fond discret. La musique complète démarre juste après, avec les images rythmées.",
    {
      length: 5.1,
      cuts: [take("fawnLive", 0), ...run(["sunset", "towers", "cliff", "garden", "dunes"], 2.1)],
      sounds: [voice(0.1, 1.9), music(0, 2.1, [[0, 0.15]]), music(2.1, 5.1)],
      notes: [
        { from: 0, to: 2.1, text: "Accroche parlée" },
        { from: 2.1, to: 5.1, text: "La musique prend le relais" },
      ],
      poster: 0.25,
    },
  ),
  "sound-swell": edit(
    "La musique enfle pendant tout un plan long et atteint son sommet quand le nouveau lieu apparaît.",
    {
      length: 5.4,
      cuts: [take("pagoda", 0, { push: 0.09 }), take("dunes", 3.6)],
      sounds: [
        music(0, 5.4, [
          [0, 0.08],
          [3.6, 1],
          [5.4, 0.9],
        ]),
      ],
      notes: [{ from: 3.6, to: 5.4, text: "Sommet sur la révélation" }],
      poster: 0.6,
    },
  ),
  "sound-reverb-tail": edit(
    "La musique s’arrête brutalement sur la coupe. Seul un écho léger s’éteint doucement sur le plan suivant.",
    {
      length: 4.8,
      cuts: [...run(["sunset", "towers", "cliff"], 0, 0.8), take("forest", 2.4)],
      sounds: [
        music(0, 2.4),
        {
          ...effect("impact", 2.4, 4.6, [
            [2.4, 0.6],
            [4.6, 0],
          ]),
        },
      ],
      notes: [{ from: 2.4, to: 4.6, text: "Écho seul" }],
      poster: 0.58,
    },
  ),
  "sound-heartbeat": edit(
    "La musique disparaît. Il ne reste qu’un battement sourd et régulier, juste avant que tout bascule.",
    {
      length: 5.4,
      cuts: [take("garden", 0), take("fawnLive", 1.2, { push: 0.1 }), take("wing", 4.2)],
      sounds: [
        music(0, 1.2),
        music(4.2, 5.4),
        ...[1.5, 2.4, 3.3].map((at) => ({
          ...effect("impact", at, at + 0.75, [
            [at, 0.7],
            [at + 0.5, 0],
          ]),
          filter: "muffled" as const,
        })),
      ],
      notes: [{ from: 1.2, to: 4.2, text: "Battement seul" }],
      poster: 0.5,
    },
  ),
  "sound-reaction": edit(
    "L’annonce se termine sur la rivière et l’image passe au faon. Pas de musique sur cette coupe, seulement le lieu. Elle n’entre qu’une seconde plus tard, quand il baisse la tête.",
    {
      length: 4.2,
      cuts: [take("rapids", 0), take("fawnLive", 1.7, { at: 1.6 })],
      sounds: [voice(0.1, 1.5), ambience(0, 4.2, [[0, 0.3]]), music(2.7, 4.2)],
      notes: [
        { from: 1.7, to: 2.7, text: "Sans musique" },
        { from: 2.7, to: 4.2, text: "Il baisse la tête" },
      ],
      poster: 0.7,
    },
  ),
};
