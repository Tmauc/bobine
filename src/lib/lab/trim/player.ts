import { duration, FPS, startOf, type Sequence } from "./model";

/** Which shot each of the four pictures belongs to, and which edge it shows. */
const PICTURES = [
  { shot: 0, edge: "out" },
  { shot: 1, edge: "in" },
  { shot: 1, edge: "out" },
  { shot: 2, edge: "in" },
] as const;
/** The picture that plays each shot back. */
const PLAYS = [0, 1, 3] as const;

const timeOf = (frame: number) => (frame + 0.5) / FPS;

/** Follow the wanted frame without piling up seeks: only the latest one counts. */
function createSeeker(video: HTMLVideoElement) {
  let wanted = 0;
  let shown = -1;
  const go = () => {
    if (video.readyState === 0 || video.seeking || wanted === shown) return;
    shown = wanted;
    video.currentTime = timeOf(wanted);
  };
  video.addEventListener("loadedmetadata", go);
  video.addEventListener("seeked", go);
  return (frame: number, force = false) => {
    if (force) shown = -1;
    wanted = frame;
    go();
  };
}

async function load(videos: readonly HTMLVideoElement[]): Promise<void> {
  const files = new Map<string, Promise<string>>();
  const fetchFile = async (file: string) => {
    const response = await fetch(file);
    if (!response.ok) throw new Error("Cannot load " + file);
    return URL.createObjectURL(await response.blob());
  };
  await Promise.all(
    videos.map(async (video) => {
      // MP4 first, as in the demos, for Safari.
      const type = video.canPlayType('video/mp4; codecs="avc1.64001f"') ? ".mp4" : ".webm";
      const file = (video.dataset.file ?? "") + type;
      const url = files.get(file) ?? fetchFile(file);
      files.set(file, url);
      video.src = await url;
    }),
  );
}

interface PlayerOptions {
  readonly videos: readonly HTMLVideoElement[];
  /** Called for each painted frame, with the position in the sequence, or null when it stops. */
  readonly onFrame: (position: number | null, picture: number) => void;
}

export function createPlayer({ videos, onFrame }: PlayerOptions) {
  const seekers = videos.map(createSeeker);
  let sequence: Sequence = [];
  let request = 0;

  function rest(force = false): void {
    PICTURES.forEach(({ shot, edge }, index) => {
      const source = sequence[shot];
      if (source) seekers[index]?.(edge === "in" ? source.in : source.out - 1, force);
    });
  }

  function stop(): void {
    if (!request) return;
    cancelAnimationFrame(request);
    request = 0;
    for (const video of videos) video.pause();
    onFrame(null, 0);
    rest(true);
  }

  function run(index: number): void {
    const picture = PLAYS[index];
    const video = picture === undefined ? undefined : videos[picture];
    const shot = sequence[index];
    if (picture === undefined || !video || !shot) {
      stop();
      return;
    }
    const start = startOf(sequence, index);
    const tick = () => {
      const frame = video.currentTime * FPS - shot.in;
      if (frame >= duration(shot) || video.ended) {
        video.pause();
        run(index + 1);
        return;
      }
      onFrame(start + Math.max(0, frame), picture);
      request = requestAnimationFrame(tick);
    };
    video.play().catch(stop);
    tick();
  }

  return {
    ready: load(videos),
    show(next: Sequence): void {
      stop();
      sequence = next;
      rest();
    },
    toggle(): void {
      if (request) {
        stop();
        return;
      }
      sequence.forEach((shot, index) => seekers[PLAYS[index] ?? 0]?.(shot.in, true));
      run(0);
    },
  };
}
