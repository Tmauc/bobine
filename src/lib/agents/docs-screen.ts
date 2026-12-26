import { MAP_NOTICE, screenMaps } from "../screen/maps";
import { describeZones } from "../screen/place";
import type { Doc } from "./markdown";

/** The drawn maps, told in words. */
export function screenDoc(): Doc {
  const maps = screenMaps.map((map) =>
    [
      `## ${map.title}`,
      map.summary + (map.keys ? ` Raccourci : ${map.keys}.` : ""),
      describeZones(map),
    ].join("\n\n"),
  );
  return {
    path: "/ecran",
    kind: "reference",
    title: "Se repérer dans Resolve",
    summary: "Où se trouve chaque zone des pages de DaVinci Resolve 21, son nom et son rôle.",
    verification: "Positions relevées dans le manuel Resolve 21, pas sur une machine.",
    sources: [],
    keywords: screenMaps.flatMap(({ zones }) => zones.map(({ en }) => en)),
    body: [MAP_NOTICE, ...maps].join("\n\n"),
  };
}
