// Reads the real content files, so that loaders can run outside Astro.
import { globSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { schemas } from "../../src/lib/content/schemas";

export type CollectionKey = keyof typeof schemas;
export interface CollectionEntry<K extends CollectionKey> {
  id: string;
  data: ReturnType<(typeof schemas)[K]["parse"]>;
  body?: string;
}

export function getCollection<K extends CollectionKey>(name: K): Promise<CollectionEntry<K>[]> {
  const base = `src/content/${name}/`;
  const entries = globSync(base + "**/*.{json,md}").map((file) => {
    const raw = readFileSync(file, "utf8");
    const match = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw);
    const data = schemas[name].parse(match ? parse(match[1] ?? "") : JSON.parse(raw));
    const id = file.slice(base.length).replace(/\.(json|md)$/, "");
    return { id, data, body: match?.[2] } as CollectionEntry<K>;
  });
  return Promise.resolve(entries);
}
