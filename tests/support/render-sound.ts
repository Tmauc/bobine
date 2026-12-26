import { loadSounds, playSounds } from "../../src/lib/demos/audio";
import { allDemos } from "../../src/lib/demos/catalog";
import { level } from "../../src/lib/demos/level";

const rate = 24_000;
/** Seconds of each measured slice. */
const slice = 0.05;

/** Runs in the browser. Mixes a demo without playing it, then measures its loudness over time. */
async function render(id: string, seen: number) {
  const demo = (await allDemos())[id];
  const sounds = demo?.sounds ?? [];
  const length = (demo?.duration ?? 0) - seen;
  const context = new OfflineAudioContext(1, Math.ceil(length * rate), rate);
  playSounds(context, sounds, await loadSounds(context, sounds), seen);
  const samples = (await context.startRendering()).getChannelData(0);
  return Array.from({ length: Math.floor(length / slice) }, (_, i) => {
    const part = samples.subarray(i * slice * rate, (i + 1) * slice * rate);
    const from = seen + i * slice;
    const active = (time: number) => sounds.some(({ start, end }) => time > start && time < end);
    return {
      time: from,
      loudness: Math.sqrt(part.reduce((sum, value) => sum + value * value, 0) / part.length),
      peak: part.reduce((most, value) => Math.max(most, Math.abs(value)), 0),
      expected: Math.max(0, ...sounds.map((sound) => level(sound, from + slice / 2))),
      silent: !active(from) && !active(from + slice / 2) && !active(from + slice),
    };
  });
}

/** Every demo with sounds: from its start, and from its middle as after a late start. */
export async function renderAll() {
  const demos = Object.entries(await allDemos()).filter(([, { sounds }]) => sounds);
  return Promise.all(
    demos.map(async ([id, { duration }]) => ({
      id,
      whole: await render(id, 0),
      late: await render(id, duration / 2),
    })),
  );
}
