import { erase, loadClip } from "./clips";

export interface Film {
  readonly frames: readonly CanvasImageSource[];
  readonly width: number;
  readonly height: number;
  readonly fps: number;
}
export interface Clip {
  readonly file: string;
  /** Seconds kept in memory, from the start of the file. */
  readonly from: number;
  readonly length: number;
  readonly fps: number;
}

const still = (file: string) => `/media/images/${file}-1280.jpg`;
const clip = (file: string, from: number, length: number, fps = 24): Clip => ({
  file: `/media/clips/${file}`,
  from,
  length,
  fps,
});

export const shots = {
  dunes: still("desert-dunes-sunset"),
  forest: still("misty-dark-forest"),
  cliffs: still("sunset-sea-cliffs"),
  rocket: still("tos-00-1c-rocket-factory"),
  bridge: still("tos-01-2a-amsterdam-bridge"),
  city: still("tos-03-1a-blue-city"),
  house: still("tos-04-2b-ivy-house"),
  houseLog: still("tos-04-2b-ivy-house-log"),
  trio: still("tos-04-3e-warm-trio"),
  portrait: still("tos-04-5h-magenta-portrait"),
  robot: still("tos-05-6a-bridge-robot"),
  rope: still("tos-07-3f-golden-backlight"),
  junkyard: still("tos-09-1a-robot-junkyard"),
  thomStill: still("clip-shot-reverse-thom"),
  celiaStill: still("clip-shot-reverse-celia"),
  walk: clip("tracking-bridge-walk", 0, 3),
  wide: clip("scene-wide-bridge", 0, 4.9, 12),
  close: clip("scene-closeup-bridge", 0, 2.5),
  thom: clip("shot-reverse-thom", 0, 2.5),
  celia: clip("shot-reverse-celia", 0, 2.1),
  descent: clip("match-cut-rope-descent", 1.6, 2),
  landing: clip("match-cut-rope-landing", 0, 3),
  doorway: clip("match-cut-house-wide", 2.2, 2.2),
  garden: clip("match-cut-house-reverse", 0, 2.4),
} as const satisfies Record<string, string | Clip>;
export type ShotName = keyof typeof shots;

interface Kept {
  readonly film: Promise<Film>;
  /** Demos on screen that show it. */
  users: number;
}
const stills = new Map<string, Promise<Film>>();
const clips = new Map<string, Kept>();
/** Decoded clips weigh about 50 MB each: only the last one waits for a demo to come back. */
const keptClips = 1;

async function loadStill(path: string): Promise<Film> {
  const image = new Image();
  image.decoding = "async";
  image.src = path;
  await image.decode();
  return { frames: [image], width: image.naturalWidth, height: image.naturalHeight, fps: 1 };
}

function keepClip(source: Clip): Kept {
  const kept: Kept = { users: 0, film: loadClip(source, () => kept.users > 0) };
  kept.film.catch(() => {
    if (clips.get(source.file) === kept) clips.delete(source.file);
  });
  return kept;
}

function keepStill(path: string): Promise<Film> {
  const film = stills.get(path) ?? loadStill(path);
  stills.set(path, film);
  film.catch(() => stills.delete(path));
  return film;
}

/** The still taken from a clip: it shows at once, while the clip takes seconds to decode. */
export function loadPoster(name: ShotName): Promise<Film> {
  const source: string | Clip = shots[name];
  return keepStill(
    typeof source === "string" ? source : still(source.file.replace("/media/clips/", "clip-")),
  );
}

export function loadFilm(name: ShotName): Promise<Film> {
  const source: string | Clip = shots[name];
  if (typeof source === "string") return keepStill(source);
  const kept = clips.get(source.file) ?? keepClip(source);
  kept.users++;
  // Last in the map: the last one to be erased.
  clips.delete(source.file);
  clips.set(source.file, kept);
  return kept.film;
}

/** To call once per loaded film: the pictures of a clip nobody shows are erased. */
export function releaseFilm(name: ShotName) {
  const source: string | Clip = shots[name];
  const released = typeof source === "string" ? undefined : clips.get(source.file);
  if (released) released.users--;
  const unused = Array.from(clips).filter(([, { users }]) => users === 0);
  for (const [file, { film }] of unused.slice(0, -keptClips)) {
    clips.delete(file);
    film.then(
      ({ frames }) => {
        erase(frames);
      },
      () => undefined,
    );
  }
}

/** Nearest decoded picture at a clip time. Stills ignore the time. */
export function pictureAt(film: Film, seconds: number) {
  const last = film.frames.length - 1;
  return film.frames[Math.max(0, Math.min(last, Math.floor(seconds * film.fps + 1e-6)))];
}
