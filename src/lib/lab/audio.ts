const files = {
  drums: "percussion-rhythm-loop",
  forest: "forest-ambience",
} as const;
export type SoundName = keyof typeof files;

let context: AudioContext | undefined;
const buffers = new Map<SoundName, Promise<AudioBuffer>>();
let stopCurrent: (() => void) | undefined;

function load(audio: AudioContext, name: SoundName): Promise<AudioBuffer> {
  const known = buffers.get(name);
  if (known) return known;
  const opus = new Audio().canPlayType('audio/ogg; codecs="opus"') !== "";
  const buffer = fetch(`/media/audio/${files[name]}.${opus ? "opus" : "m4a"}`)
    .then((response) => {
      if (!response.ok) throw new Error("Cannot load " + name);
      return response.arrayBuffer();
    })
    .then((data) => audio.decodeAudioData(data));
  buffers.set(name, buffer);
  buffer.catch(() => buffers.delete(name));
  return buffer;
}

/** One stretch of sound: when it starts, where in the file, how long, how loud. Seconds. */
export interface Piece {
  readonly sound: SoundName;
  readonly at: number;
  readonly from: number;
  readonly length: number;
  readonly level: number;
}
/** Long enough to avoid a click at each end, too short to hear as a fade. */
const EDGE = 0.012;

function schedule(audio: AudioContext, buffer: AudioBuffer, piece: Piece, origin: number) {
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  const start = origin + piece.at;
  const end = start + piece.length;
  source.buffer = buffer;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(piece.level, start + EDGE);
  gain.gain.setValueAtTime(piece.level, end - EDGE);
  gain.gain.linearRampToValueAtTime(0, end);
  source.connect(gain).connect(audio.destination);
  source.start(start, piece.from, piece.length);
  return () => {
    source.stop();
    gain.disconnect();
  };
}

/**
 * Play pieces after a click, and report the time heard on every frame. The audio clock leads, the
 * picture follows. `onTime` gets null once, when the sound ends or another module takes over.
 */
export async function playPieces(
  pieces: readonly Piece[],
  length: number,
  onTime: (time: number | null) => void,
): Promise<() => void> {
  stopCurrent?.();
  const audio = (context ??= new AudioContext());
  await audio.resume();
  const loaded = await Promise.all(
    pieces.map(async (piece) => ({ piece, buffer: await load(audio, piece.sound) })),
  );
  stopCurrent?.();
  const origin = audio.currentTime + 0.08;
  const cancels = loaded.map(({ piece, buffer }) => schedule(audio, buffer, piece, origin));
  let request = 0;
  const stop = () => {
    if (stopCurrent !== stop) return;
    stopCurrent = undefined;
    cancelAnimationFrame(request);
    for (const cancel of cancels) cancel();
    onTime(null);
  };
  stopCurrent = stop;
  const tick = () => {
    const time = audio.currentTime - origin;
    if (time >= length) {
      stop();
      return;
    }
    onTime(Math.max(0, time));
    request = requestAnimationFrame(tick);
  };
  tick();
  return stop;
}
