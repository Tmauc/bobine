import { getCollection, type CollectionEntry, type CollectionKey } from "astro:content";
import { byReadingOrder } from "../content/tracks";

async function entries<K extends CollectionKey>(name: K) {
  const list: CollectionEntry<K>[] = await getCollection(name);
  return list
    .map(({ id, data }) => ({ ...(data as CollectionEntry<K>["data"]), id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

async function chapters() {
  const list = await getCollection("chapters");
  return list.map(({ id, data, body }) => ({ ...data, id, body: body ?? "" })).sort(byReadingOrder);
}

/** Everything the machine side publishes, read from the content collections. */
export async function loadLibrary() {
  return {
    chapters: await chapters(),
    effects: await entries("effects"),
    workshops: (await entries("workshops")).sort((a, b) => a.order - b.order),
    troubleshooting: (await entries("troubleshooting")).sort((a, b) => a.order - b.order),
    glossary: await entries("glossary"),
    creators: await entries("creators"),
    sources: await entries("sources"),
    features: await entries("resolve-features"),
  };
}
export type Library = Awaited<ReturnType<typeof loadLibrary>>;
