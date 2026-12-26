import { existsSync, readdirSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { mountDemo } from "../../../src/lib/demos";
import { allDemos, findDemo } from "../../../src/lib/demos/catalog";
import { loadDemo } from "../../../src/lib/demos/load";
import { shots } from "../../../src/lib/demos/media";
import type { Definition } from "../../../src/lib/demos/model";
import { frameAt, frameRate } from "../../../src/lib/demos/playback";
import { level } from "../../../src/lib/demos/level";
import { peak } from "../../../src/lib/demos/waves";
import effectMap from "./effect-map.json";
import { record } from "./recorder";

let demos: Record<string, Definition>;
beforeAll(async () => {
  Object.assign(globalThis, {
    Path2D: class {
      constructor(public path = "") {}
      moveTo(x: number, y: number) {
        this.path += `M${String(x)} ${String(y)}`;
      }
      lineTo(x: number, y: number) {
        this.path += `L${String(x)} ${String(y)}`;
      }
    },
  });
  demos = await allDemos();
});

describe("demo catalog", () => {
  it("paints every demo the same way twice, with finite values, at any position", () => {
    for (const [id, demo] of Object.entries(demos))
      for (const t of [0, 0.13, 0.25, 0.5, 0.501, 0.75, 0.97, 1]) {
        const first = record(demo, t);
        expect(first.length, id).toBeGreaterThan(0);
        expect(record(demo, t), `${id} at ${String(t)}`).toEqual(first);
      }
  });

  it("moves, uses every declared source and keeps sane bounds", () => {
    for (const [id, demo] of Object.entries(demos)) {
      const frames = Array.from({ length: 41 }, (_, i) => record(demo, i / 40));
      expect(new Set(frames.map((log) => log.join())).size, id).toBeGreaterThan(1);
      const painted = frames.flat().join();
      for (const source of demo.sources)
        expect(painted, `${id} ${source}`).toContain(`shot(${source},`);
      expect(demo.duration, id).toBeGreaterThanOrEqual(1);
      expect(demo.duration, id).toBeLessThanOrEqual(20);
      expect(demo.poster, id).toBeGreaterThanOrEqual(0);
      expect(demo.poster, id).toBeLessThanOrEqual(1);
    }
  });

  it("describes every demo in plain French copy", () => {
    for (const [id, { description }] of Object.entries(demos)) {
      expect(description.length, id).toBeGreaterThan(40);
      expect(description, id).not.toMatch(/[–—;]/);
    }
  });

  it("finds a demo by id and refuses unknown ones", async () => {
    for (const id of Object.keys(demos)) expect(await findDemo(id), id).toBe(demos[id]);
    expect(await findDemo("transition-nope")).toBeUndefined();
    expect(await findDemo("constructor")).toBeUndefined();
    await expect(loadDemo("transition-nope")).rejects.toThrow(RangeError);
    expect(mountDemo).toBeTypeOf("function");
  });

  it("only points to existing demos from the effect pages", () => {
    const folder = "src/content/effects";
    for (const file of readdirSync(folder)) {
      const { demo } = JSON.parse(readFileSync(`${folder}/${file}`, "utf8")) as { demo?: string };
      if (demo) expect(Object.hasOwn(demos, demo), `${file}: ${demo}`).toBe(true);
    }
  });
});

describe("effect map", () => {
  it("points every covered effect to an existing demo, and explains the others", () => {
    expect(effectMap).toHaveLength(245);
    expect(new Set(effectMap.map(({ effectId }) => effectId)).size).toBe(245);
    for (const { effectId, contentId, demo, honesty, note } of effectMap) {
      expect(existsSync(`src/content/effects/${contentId}.json`), effectId).toBe(true);
      expect(demo === null, effectId).toBe(honesty === "none");
      if (demo) expect(Object.hasOwn(demos, demo), `${effectId}: ${demo}`).toBe(true);
      if (honesty !== "faithful") expect(note.length, effectId).toBeGreaterThan(10);
    }
  });
});

describe("demo media", () => {
  it("uses published files listed in the credits", () => {
    const credits = readFileSync("src/data/asset-credits.json", "utf8");
    for (const shot of Object.values(shots))
      for (const file of typeof shot === "string"
        ? [shot]
        : [`${shot.file}.mp4`, `${shot.file}.webm`]) {
        expect(existsSync(`public${file}`), file).toBe(true);
        expect(credits).toContain(`"${file}"`);
      }
  });
});

describe("demo time", () => {
  it("snaps to film frames within bounds", () => {
    expect(frameAt(-1, 4)).toBe(0);
    expect(frameAt(2, 4)).toBe(1);
    expect(frameAt(Number.NaN, 4)).toBe(0);
    expect(frameAt(0.5 + 0.2 / (4 * frameRate), 4)).toBe(0.5);
  });

  it("interpolates volume keyframes and stays silent outside of the clip", () => {
    const sound = { track: "Musique", wave: "drums", start: 1, end: 4 } as const;
    expect(level(sound, 0.9)).toBe(0);
    expect(level(sound, 2)).toBe(1);
    const ducked = {
      ...sound,
      gain: [
        [1, 1],
        [2, 0.2],
        [3, 0.2],
      ],
    } as const;
    expect(level(ducked, 1.5)).toBeCloseTo(0.6);
    expect(level(ducked, 3.5)).toBe(0.2);
    expect(level(ducked, 4)).toBe(0);
  });

  it("keeps measured peaks between 0 and 1", () => {
    for (const wave of ["voice", "drums", "forest", "impact", "whoosh", "wind"] as const)
      for (let time = 0; time < 12; time += 0.07) {
        expect(peak(wave, time)).toBeGreaterThanOrEqual(0);
        expect(peak(wave, time)).toBeLessThanOrEqual(1);
      }
  });
});
