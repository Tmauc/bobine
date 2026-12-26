import { black, rect, yellow } from "./drawing";
import { type Lettering, write } from "./lettering";
import type { ShotName } from "./media";
import { define, type Definition } from "./model";
import { index, out } from "./timing";
import { line, titled } from "./titles";
import { beat } from "./waves";

const bold = { size: 74 } as const;

/** Words following a voice or a beat. */

export const captions: Record<string, Definition> = {
  "text-captions": titled(
    "Des groupes de un à quatre mots s’affichent en grand et se remplacent d’un coup, au rythme de la voix.",
    "fawnLive",
    {},
    (f) => {
      f.fx({ exposure: 0.8 });
      const groups = ["Tu sais", "ce qui compte", "vraiment ?", "Le premier", "plan"];
      write(f.c, groups[index(f.t, groups.length)] ?? "", 480, 480, { size: 82 });
    },
    { duration: 2.5, poster: 0.3 },
  ),
  "text-keyword": titled(
    "Le sous-titre est blanc. Les mots importants ressortent en jaune ou en italique.",
    "rapids",
    { look: [0.4, 0.5] },
    (f) => {
      const accent: Lettering = { color: yellow };
      const slanted: Lettering = { face: "serif", italic: true, weight: 400, size: 70 };
      f.fx({ exposure: 0.85 });
      if (f.t < 0.5)
        line(
          f,
          480,
          [
            ["Garde", 0.05],
            ["toujours", 0.15],
            ["dix", 0.28, accent],
            ["images", 0.28, accent],
          ],
          { size: 62 },
        );
      else
        line(
          f,
          480,
          [
            ["de", 0.5],
            ["marge", 0.5, accent],
            ["avant", 0.65],
            ["la", 0.65],
            ["coupe", 0.75, slanted],
          ],
          { size: 62 },
        );
    },
    { duration: 2.5, poster: 0.45 },
  ),
  "text-one-word": titled(
    "Un seul mot s’affiche au centre. Le suivant le remplace en coupe sèche, sur chaque temps.",
    "towers",
    { look: [0.3, 0.4], zoom: 1.1 },
    (f) => {
      f.fx({ exposure: 0.6 });
      const words = ["Filmer", "couper", "écouter", "recouper", "montrer"];
      const word = words[Math.min(4, Math.floor(f.time / beat + 1e-6))] ?? "";
      write(f.c, word, 480, 318, { size: 142 });
    },
    { duration: beat * 5, poster: 0.3 },
  ),
  "text-beat": define(
    "Chaque mot apparaît avec un plan, sur une frappe de la musique, grossit d’un rien puis cède la place.",
    ["sunset", "towers", "garden", "dunes"],
    (f) => {
      const step = Math.min(3, Math.floor(f.time / beat + 1e-6));
      const shot = (["sunset", "towers", "garden", "dunes"] as const)[step] ?? "sunset";
      f.shot(shot, { zoom: 1.04, look: [0.5, 0.4] });
      f.fx({ exposure: 0.62 });
      const hit = out(f.time - step * beat, 0, 0.2);
      write(f.c, ["Un", "deux", "trois", "partez"][step] ?? "", 480, 325, { size: 130 + 40 * hit });
    },
    { duration: beat * 4, poster: 0.9 },
  ),
  "text-adaptive": define(
    "Le sous-titre change de hauteur d’un plan à l’autre pour rester dans une zone vide, sans jamais couvrir le sujet.",
    ["sunset", "dunes", "fawn"],
    (f) => {
      const list: readonly (readonly [ShotName, string, number, number])[] = [
        ["fawn", "Il lève la tête", 640, 494],
        ["dunes", "rien à l’horizon", 480, 150],
        ["sunset", "et soudain", 480, 494],
      ];
      const entry = list[index(f.t, 3)];
      if (!entry) return;
      const [shot, text, x, y] = entry;
      f.shot(shot, { zoom: 1.03 + 0.04 * f.t, look: [0.45, 0.4] });
      f.fx({ exposure: 0.8 });
      write(f.c, text, x, y, bold);
    },
    { duration: 3.6 },
  ),
  "text-band": titled(
    "Un rectangle sombre à moitié transparent se glisse derrière le texte. La phrase devient lisible et l’image reste visible.",
    "river",
    { look: [0.45, 0.4] },
    (f) => {
      f.c.globalAlpha = 0.72 * f.strength;
      rect(f.c, black, 0, 386, 960 * out(f.t, 0.3, 0.55), 104);
      f.c.globalAlpha = 1;
      write(f.c, "On s’était dit rendez-vous ici", 480, 456, { size: 52 });
    },
  ),
};
