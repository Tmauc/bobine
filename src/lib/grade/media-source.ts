export type GradeSource = HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | OffscreenCanvas;
export type Size = readonly [width: number, height: number];

export function sourceSize(source: GradeSource): Size {
  if ("videoWidth" in source)
    return source.readyState >= 2 ? [source.videoWidth, source.videoHeight] : [0, 0];
  if ("naturalWidth" in source) return [source.naturalWidth, source.naturalHeight];
  return [source.width, source.height];
}

export function watchSource(
  source: GradeSource,
  invalidate: () => void,
  motion: MediaQueryList,
  error: () => void,
): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  if ("naturalWidth" in source) {
    source.addEventListener("load", invalidate, { signal });
    source.addEventListener("error", error, { signal });
  }

  if ("videoWidth" in source) {
    const video = source;
    let callback: number | undefined;
    function stop(): void {
      if (callback === undefined) return;
      video.cancelVideoFrameCallback(callback);
      callback = undefined;
    }
    function listen(): void {
      if (signal.aborted || callback !== undefined || motion.matches || video.paused || video.ended)
        return;
      if (typeof video.requestVideoFrameCallback !== "function") return;
      callback = video.requestVideoFrameCallback(() => {
        callback = undefined;
        invalidate();
        listen();
      });
    }
    video.addEventListener("loadeddata", invalidate, { signal });
    video.addEventListener("emptied", invalidate, { signal });
    video.addEventListener("error", error, { signal });
    video.addEventListener("resize", invalidate, { signal });
    video.addEventListener("playing", listen, { signal });
    video.addEventListener("waiting", stop, { signal });
    video.addEventListener("ended", stop, { signal });
    video.addEventListener(
      "pause",
      () => {
        stop();
        invalidate();
      },
      { signal },
    );
    video.addEventListener(
      "seeked",
      () => {
        if (video.paused || !motion.matches) invalidate();
      },
      { signal },
    );
    if (typeof video.requestVideoFrameCallback !== "function") {
      video.addEventListener(
        "timeupdate",
        () => {
          if (!motion.matches) invalidate();
        },
        { signal },
      );
    }
    motion.addEventListener(
      "change",
      () => {
        if (motion.matches) stop();
        else listen();
      },
      { signal },
    );
    signal.addEventListener("abort", stop, { once: true });
    listen();
  }
  return () => {
    controller.abort();
  };
}
