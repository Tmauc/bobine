import { level } from "./level";
import { noise } from "./timing";
import type { Sound } from "./timeline";
import { peak, type WaveName } from "./waves";

type FileWave = Exclude<WaveName, "voice">;
type Buffers = ReadonlyMap<WaveName, AudioBuffer>;

/** The CC0 recordings whose peaks are drawn on the timelines. */
const files: Record<FileWave, string> = {
  drums: "percussion-rhythm-loop",
  forest: "forest-ambience",
  impact: "cinematic-metal-impact",
  whoosh: "transition-air-whoosh",
  wind: "wind-whoosh-loop",
};
/** Moderate: well under a video played on the same machine. */
const volume = 0.35;
/** Measured so that voices, drums and hits sound equally loud, with ambiences a little under. */
const trims: Record<WaveName, number> = {
  drums: 1,
  forest: 1.9,
  impact: 1,
  whoosh: 1.7,
  wind: 1.8,
  voice: 1.7,
};
/** Seconds, short enough to stay a hard cut and long enough not to click. */
const edge = 0.005;
const decoded = new Map<WaveName, Promise<AudioBuffer>>();

async function decode(context: BaseAudioContext, file: string, type: string) {
  const response = await fetch(`/media/audio/${file}.${type}`);
  if (!response.ok) throw new Error(`Cannot load ${file}.${type}`);
  return context.decodeAudioData(await response.arrayBuffer());
}

function load(context: BaseAudioContext, wave: FileWave) {
  const known = decoded.get(wave);
  if (known) return known;
  // Browsers without Ogg Opus reject the first file.
  const buffer = decode(context, files[wave], "opus").catch(() =>
    decode(context, files[wave], "m4a"),
  );
  decoded.set(wave, buffer);
  buffer.catch(() => decoded.delete(wave));
  return buffer;
}

export async function loadSounds(context: BaseAudioContext, sounds: readonly Sound[]) {
  const waves = new Set(sounds.map(({ wave }) => wave));
  const list = [...waves].filter((wave) => wave !== "voice");
  const buffers = await Promise.all(
    list.map(async (wave) => [wave, await load(context, wave)] as const),
  );
  return new Map<WaveName, AudioBuffer>(buffers);
}

/** Wordless speech: a buzz through three mouth resonances, shaped by the envelope that is drawn. */
function speak(context: BaseAudioContext, offset: number, at: number, length: number) {
  const buzz = new OscillatorNode(context, { type: "sawtooth", frequency: 118 });
  const mouth = new GainNode(context, { gain: 0 });
  const envelope = Float32Array.from({ length: Math.max(2, Math.ceil(length * 100)) }, (_, i) =>
    peak("voice", offset + i / 100),
  );
  mouth.gain.setValueCurveAtTime(envelope, at, length);
  const vowels = [
    [730, 1090, 2440],
    [390, 1990, 2550],
    [570, 840, 2410],
    [300, 870, 2240],
    [530, 1840, 2480],
  ];
  const resonances = [1.6, 1, 0.5].map((gain, i) => {
    const filter = new BiquadFilterNode(context, { type: "bandpass", Q: 6 + 3 * i });
    buzz.connect(filter).connect(new GainNode(context, { gain })).connect(mouth);
    return filter;
  });
  for (let time = 0; time < length; time += 0.12) {
    const seed = Math.floor((offset + time) / 0.24);
    const vowel = vowels[Math.floor(noise(seed) * vowels.length)] ?? [];
    buzz.frequency.setTargetAtTime(104 + 34 * noise(seed + 50), at + time, 0.06);
    resonances.forEach((filter, i) => {
      filter.frequency.setTargetAtTime(vowel[i] ?? 1000, at + time, 0.03);
    });
  }
  buzz.start(at);
  buzz.stop(at + length);
  return mouth;
}

function replay(context: BaseAudioContext, buffer: AudioBuffer, sound: Sound, offset: number) {
  const loop = sound.wave !== "impact" && sound.wave !== "whoosh";
  const source = new AudioBufferSourceNode(context, { buffer, loop });
  return {
    source,
    start: (at: number, length: number) => {
      source.start(at, loop ? offset % buffer.duration : Math.min(offset, buffer.duration));
      source.stop(at + length);
    },
  };
}

function filtered(context: BaseAudioContext, input: AudioNode, filter: Sound["filter"]) {
  if (!filter) return input;
  if (filter === "muffled")
    return input
      .connect(new BiquadFilterNode(context, { type: "lowpass", frequency: 220 }))
      .connect(new GainNode(context, { gain: 3 }));
  return input
    .connect(new BiquadFilterNode(context, { type: "highpass", frequency: 400 }))
    .connect(new BiquadFilterNode(context, { type: "lowpass", frequency: 3000 }))
    .connect(new GainNode(context, { gain: 1.6 }));
}

/** Schedules every sound of a demo, from the second of the edit seen on screen. */
export function playSounds(
  context: BaseAudioContext,
  sounds: readonly Sound[],
  buffers: Buffers,
  seen: number,
) {
  const now = context.currentTime;
  // What is scheduled now comes out later: skipping that delay keeps sounds on their cuts.
  const from = seen + (context instanceof AudioContext ? context.outputLatency || 0 : 0);
  const master = new GainNode(context, { gain: volume });
  master.connect(context.destination);
  for (const sound of sounds) {
    const begin = Math.max(sound.start, from);
    const length = sound.end - begin;
    if (length <= edge * 3) continue;
    const at = now + begin - from;
    const offset = (sound.from ?? 0) + begin - sound.start;
    const fader = new GainNode(context, { gain: 0 });
    const times = [begin + edge, ...(sound.gain ?? []).map(([time]) => time), sound.end - edge];
    fader.gain.setValueAtTime(0, at);
    for (const time of times)
      if (time >= begin + edge && time <= sound.end - edge)
        fader.gain.linearRampToValueAtTime(level(sound, time), now + time - from);
    fader.gain.linearRampToValueAtTime(0, at + length);
    const buffer = buffers.get(sound.wave);
    let voice: AudioNode;
    if (sound.wave === "voice") voice = speak(context, offset, at, length);
    else if (buffer) {
      const played = replay(context, buffer, sound, offset);
      played.start(at, length);
      voice = played.source;
    } else continue;
    filtered(context, voice, sound.filter)
      .connect(new GainNode(context, { gain: trims[sound.wave] }))
      .connect(fader)
      .connect(master);
  }
  return master;
}
