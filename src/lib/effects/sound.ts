import type { mountDemo } from "../demos";
import type { Demo } from "../demos/load";

/** Seconds the sound may drift from the picture before it starts again from the picture. */
const drift = 0.12;

interface Session {
  context: AudioContext;
  master?: GainNode;
  /** Context time at which the demo was at its first second. */
  origin: number;
  schedule?: (time: number) => GainNode;
}

/** Sound of one demo. Only a click on its button starts it. Pausing or leaving stops it. */
export function mountSound(
  button: HTMLButtonElement,
  canvas: HTMLElement,
  player: ReturnType<typeof mountDemo>,
) {
  const label = button.textContent.trim();
  let demo: Demo | undefined;
  let session: Session | undefined;

  function stop() {
    const ending = session;
    session = undefined;
    button.textContent = label;
    if (!ending) return;
    ending.master?.gain.setTargetAtTime(0, ending.context.currentTime, 0.01);
    setTimeout(() => void ending.context.close(), 60);
  }
  function leave() {
    if (!session) return;
    stop();
    player.pause();
  }
  async function start({ sounds }: Demo) {
    const own: Session = { context: new AudioContext(), origin: 0 };
    session = own;
    button.textContent = "Couper le son";
    try {
      const { loadSounds, playSounds } = await import("../demos/audio");
      const buffers = await loadSounds(own.context, sounds);
      // Muted, paused or gone while the files were loading.
      if (session !== own) return;
      player.seek(0);
      own.schedule = (time) => playSounds(own.context, sounds, buffers, time);
      player.play();
    } catch (error) {
      console.error("Demo sound failed", error);
      if (session !== own) return;
      stop();
      button.disabled = true;
      button.textContent = "Son indisponible";
    }
  }

  button.addEventListener("click", () => {
    if (session) stop();
    else if (demo) void start(demo);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) leave();
  });
  window.addEventListener("pagehide", leave);
  new IntersectionObserver((entries) => {
    if (!entries.at(-1)?.isIntersecting) leave();
  }).observe(canvas);

  return {
    ready(loaded: Demo) {
      demo = loaded;
    },
    /** Called at every painted picture: the picture leads, the sound follows. */
    follow(position: number, playing: boolean) {
      if (!session?.schedule || !demo) return;
      if (!playing) {
        stop();
        return;
      }
      const time = position * demo.duration;
      const { context, master, origin, schedule } = session;
      if (master && Math.abs(context.currentTime - origin - time) < drift) return;
      master?.disconnect();
      session.origin = context.currentTime - time;
      session.master = schedule(time);
    },
  };
}
