interface Ranked {
  readonly slug: string;
  readonly type: string;
  readonly name: string;
  readonly mustHave: number;
}

/**
 * Most useful first. At equal usefulness the types take turns, so neighbours differ, and each type
 * starts with the effects whose picture shows at once. The same scene never comes back within five tiles
 * while another one is left.
 */
export function arrangeWall<Effect extends Ranked>(
  effects: readonly Effect[],
  pictured: (slug: string) => boolean,
  scene: (effect: Effect) => string,
): Effect[] {
  const ranks = Map.groupBy(effects, ({ mustHave }) => mustHave);
  return Array.from(ranks)
    .sort(([a], [b]) => b - a)
    .flatMap(([, rank]) => {
      const queues = Map.groupBy(
        rank.toSorted(
          (a, b) =>
            Number(pictured(b.slug)) - Number(pictured(a.slug)) ||
            a.name.localeCompare(b.name, "fr"),
        ),
        ({ type }) => type,
      );
      const longest = Math.max(...Array.from(queues.values(), ({ length }) => length));
      const turns = Array.from({ length: longest }, (_, turn) =>
        Array.from(queues.values()).flatMap((queue) => queue.slice(turn, turn + 1)),
      );
      return spread(turns.flat(), scene);
    });
}

function spread<Item>(items: readonly Item[], scene: (item: Item) => string): Item[] {
  const left = [...items];
  const wall: Item[] = [];
  while (left.length > 0) {
    const recent = new Set(wall.slice(-5).map(scene));
    const next = left.findIndex((item) => !recent.has(scene(item)));
    wall.push(...left.splice(Math.max(next, 0), 1));
  }
  return wall;
}
