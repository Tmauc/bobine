import type { Clip, Film } from "./media";

const width = 768;
const height = 320;
let queue: Promise<unknown> = Promise.resolve();

function once(video: HTMLVideoElement, name: "loadeddata" | "seeked") {
  return new Promise<void>((resolve, reject) => {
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
        reject(new Error(`Cannot decode ${video.src}`));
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
function sweep(video: HTMLVideoElement, clip: Clip, frames: (HTMLCanvasElement | undefined)[]) {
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
      if (index >= frames.length - 1) finish();
      else video.requestVideoFrameCallback(grab);
    };
    video.addEventListener("ended", finish, { once: true });
    video.requestVideoFrameCallback(grab);
    video.playbackRate = 2;
    video.play().catch(finish);
  });
}

async function decode(clip: Clip): Promise<Film> {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  const webm = video.canPlayType('video/webm; codecs="vp9"') !== "";
  video.src = clip.file + (webm ? ".webm" : ".mp4");
  const frames = new Array<HTMLCanvasElement | undefined>(Math.round(clip.length * clip.fps));
  try {
    await once(video, "loadeddata");
    if (typeof video.requestVideoFrameCallback === "function") await sweep(video, clip, frames);
    for (let index = 0; index < frames.length; index++) {
      if (frames[index]) continue;
      const seeked = once(video, "seeked");
      video.currentTime = clip.from + (index + 0.5) / clip.fps;
      await seeked;
      frames[index] = capture(video);
    }
  } finally {
    video.removeAttribute("src");
    video.load();
  }
  return { frames: frames.filter((frame) => frame !== undefined), width, height, fps: clip.fps };
}

/** Clips decode one after the other, so a page full of demos never starts ten videos at once. */
export function loadClip(clip: Clip): Promise<Film> {
  const film = queue.then(() => decode(clip));
  queue = film.catch(() => undefined);
  return film;
}
