import type { Clip, Film } from "./media";

const width = 768;
const height = 320;
let queue: Promise<unknown> = Promise.resolve();

/** Emptying a canvas frees its memory now, the garbage collector may wait for minutes. */
export function erase(frames: readonly (CanvasImageSource | undefined)[]) {
  for (const frame of frames) if (frame instanceof HTMLCanvasElement) frame.width = 0;
}

function once(video: HTMLVideoElement, name: "loadeddata" | "seeked") {
  return new Promise<void>((resolve, reject) => {
    // A phone may never load a video, in low power mode for example: the next clips wait behind.
    setTimeout(() => {
      reject(new Error(`No ${name} from the clip`));
    }, 8000);
    video.addEventListener(
      name,
      () => {
        resolve();
      },
      { once: true },
    );
    video.addEventListener(
      "error",
      () => {
        reject(new Error("Cannot decode the clip"));
      },
      { once: true },
    );
  });
}

function capture(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")?.drawImage(video, 0, 0, width, height);
  return canvas;
}

/** One pass at double speed grabs most frames, far faster than seeking to each of them. */
function sweep(
  video: HTMLVideoElement,
  clip: Clip,
  frames: (HTMLCanvasElement | undefined)[],
  isWanted: () => boolean,
) {
  return new Promise<void>((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      video.pause();
      resolve();
    };
    const timer = setTimeout(finish, clip.length * 1000 + 1500);
    const grab: VideoFrameRequestCallback = (_now, { mediaTime }) => {
      const position = (mediaTime - clip.from) * clip.fps;
      const index = Math.round(position);
      if (index >= 0 && index < frames.length && Math.abs(position - index) < 0.3)
        frames[index] ??= capture(video);
      if (index >= frames.length - 1 || !isWanted()) finish();
      else video.requestVideoFrameCallback(grab);
    };
    video.addEventListener("ended", finish, { once: true });
    video.requestVideoFrameCallback(grab);
    video.playbackRate = 2;
    video.play().catch(finish);
  });
}

function seek(video: HTMLVideoElement, time: number) {
  const seeked = once(video, "seeked");
  video.currentTime = time;
  return seeked;
}

/** The whole file: the host answers no byte range, without which Safari neither plays nor seeks. */
async function fetchClip(video: HTMLVideoElement, clip: Clip) {
  const mp4 = video.canPlayType('video/mp4; codecs="avc1.64001f"') !== "";
  const file = clip.file + (mp4 ? ".mp4" : ".webm");
  const response = await fetch(file);
  if (!response.ok) throw new Error(`Cannot load ${file}`);
  return URL.createObjectURL(await response.blob());
}

async function decode(clip: Clip, isWanted: () => boolean): Promise<Film> {
  const check = () => {
    if (!isWanted()) throw new Error(`Nobody waits for ${clip.file} anymore`);
  };
  check();
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  const url = await fetchClip(video, clip);
  const frames = new Array<HTMLCanvasElement | undefined>(Math.round(clip.length * clip.fps));
  try {
    const loaded = once(video, "loadeddata");
    video.src = url;
    // Safari on phones only loads the pictures of a video that plays.
    video.play().catch(() => undefined);
    await loaded;
    video.pause();
    await seek(video, clip.from);
    if (typeof video.requestVideoFrameCallback === "function")
      await sweep(video, clip, frames, isWanted);
    for (let index = 0; index < frames.length; index++) {
      check();
      if (frames[index]) continue;
      await seek(video, clip.from + (index + 0.5) / clip.fps);
      frames[index] = capture(video);
    }
  } catch (error) {
    erase(frames);
    throw error;
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
  return { frames: frames.filter((frame) => frame !== undefined), width, height, fps: clip.fps };
}

/** Clips decode one after the other, so a page full of demos never starts ten videos at once. */
export function loadClip(clip: Clip, isWanted: () => boolean): Promise<Film> {
  const film = queue.then(() => decode(clip, isWanted));
  queue = film.catch(() => undefined);
  return film;
}
