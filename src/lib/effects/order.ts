interface Ranked {
  readonly slug: string;
  readonly type: string;
  readonly name: string;
  readonly mustHave: number;
}

/**
 * Most useful first. At equal usefulness the types take turns, so neighbours differ, and each type
 * starts with the effects whose picture shows at once.
 */
export function arrangeWall<Effect extends Ranked>(
  effects: readonly Effect[],
  pictured: (slug: string) => boolean,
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
      return Array.from({ length: longest }, (_, turn) =>
        Array.from(queues.values()).flatMap((queue) => queue.slice(turn, turn + 1)),
      ).flat();
    });
}
