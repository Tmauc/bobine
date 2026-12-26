import { describe, expect, it } from "vitest";
import { goals } from "../../src/data/goals";
import { readDone, writeDone } from "../../src/lib/path/progress";

function memory() {
  const items = new Map<string, string>();
  return {
    items,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
    removeItem: (key: string) => {
      items.delete(key);
    },
  };
}

describe("guided routes", () => {
  it("keeps ticked chapters and leaves nothing once cleared", () => {
    const store = memory();
    writeDone("demo", ["editing/6"], store);
    expect(readDone("demo", store)).toEqual(["editing/6"]);
    writeDone("demo", [], store);
    expect(store.items.size).toBe(0);
  });

  it("reads damaged storage as nothing done", () => {
    const store = memory();
    store.setItem("bobine.path.demo.v1", "{oops");
    expect(readDone("demo", store)).toEqual([]);
    store.setItem("bobine.path.demo.v1", '{"a":1}');
    expect(readDone("demo", store)).toEqual([]);
  });

  it("never lists a chapter twice on one route", () => {
    for (const { slug, steps } of goals)
      expect(new Set(steps.map(({ chapter }) => chapter)).size, slug).toBe(steps.length);
  });
});
