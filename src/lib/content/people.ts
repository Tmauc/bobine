import { getCollection } from "astro:content";

/** Creators with their own page, then everyone else whose shots were studied. */
export async function listPeople() {
  const creators = (await getCollection("creators"))
    .map(({ data }) => data)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const known = new Set(creators.map(({ name }) => name));
  const others = new Map<string, string>();
  for (const { data } of await getCollection("sources"))
    if (data.platform !== "web" && !known.has(data.author) && !others.has(data.author))
      others.set(data.author, data.url);
  return {
    creators,
    others: Array.from(others).sort(([a], [b]) => a.localeCompare(b, "fr")),
  };
}
