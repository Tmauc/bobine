import type { Context } from "../../../src/lib/demos/drawing";
import type { Definition, Frame } from "../../../src/lib/demos/model";

/** Node has no canvas: this surface writes down every order it receives, in order. */
function surface(log: string[]): Context {
  const state: Record<string, unknown> = { canvas: { width: 960, height: 540 } };
  const note = (name: string, values: readonly unknown[]) => {
    for (const value of values)
      if (typeof value === "number" && !Number.isFinite(value))
        throw new Error(`${name} received ${String(value)}`);
    log.push(`${name}(${values.map((value) => JSON.stringify(value)).join()})`);
  };
  return new Proxy(state, {
    get: (_, key) =>
      key in state
        ? state[String(key)]
        : (...values: unknown[]) => {
            note(String(key), values);
            if (key === "measureText") return { width: String(values[0]).length * 30 };
            return key.toString().endsWith("Gradient") ? surface(log) : undefined;
          },
    set(_, key, value) {
      state[String(key)] = value;
      note(String(key), [value]);
      return true;
    },
  }) as Partial<Context> as Context;
}

export function record(definition: Definition, t: number, strength = 1) {
  const log: string[] = [];
  const frame = (): Frame => ({
    c: surface(log),
    t,
    time: t * definition.duration,
    strength,
    shot(name, view) {
      if (!definition.sources.includes(name)) throw new Error(`Undeclared shot: ${name}`);
      log.push(`shot(${name},${JSON.stringify(view)})`);
    },
    fx(effect, area) {
      for (const value of Object.values(effect).flat())
        if (!Number.isFinite(value)) throw new Error(`Effect received ${JSON.stringify(effect)}`);
      log.push(`fx(${JSON.stringify([effect, area])})`);
    },
    recolor(map, area) {
      const samples = [0, 0.2, 0.5, 0.8, 1].flatMap((v) => [map([v, v, v]), map([v, 0.4, 0.3])]);
      if (!samples.flat().every(Number.isFinite)) throw new Error("Cube received a broken color");
      log.push(`recolor(${JSON.stringify([samples, area])})`);
    },
    scope({ kind, to, from, zoom }) {
      log.push(`scope(${JSON.stringify([kind, to, from, zoom])})`);
    },
    sheet(paint) {
      paint(frame());
      return {} as HTMLCanvasElement;
    },
  });
  definition.paint(frame());
  return log;
}
