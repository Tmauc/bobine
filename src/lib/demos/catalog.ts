import type { Definition } from "./model";

const families = {
  transition: () => import("./transition"),
  image: () => import("./image"),
  grade: () => import("./grade"),
  speed: () => import("./speed"),
  frame: () => import("./frame"),
  rhythm: () => import("./rhythm"),
  sound: () => import("./sound"),
  structure: () => import("./structure"),
  opening: () => import("./opening"),
  text: () => import("./text"),
};

function isFamily(key: string): key is keyof typeof families {
  return Object.hasOwn(families, key);
}

/** The first word of an id names its family, loaded on demand. */
export async function findDemo(id: string): Promise<Definition | undefined> {
  const family = id.split("-")[0] ?? "";
  if (!isFamily(family)) return undefined;
  const { demos }: { demos: Record<string, Definition> } = await families[family]();
  return Object.hasOwn(demos, id) ? demos[id] : undefined;
}

export async function allDemos(): Promise<Record<string, Definition>> {
  const loaded: { demos: Record<string, Definition> }[] = await Promise.all(
    Object.values(families).map((load) => load()),
  );
  return Object.assign({}, ...loaded.map(({ demos }) => demos)) as Record<string, Definition>;
}
