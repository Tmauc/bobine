import type { ApiItem, CollectionName } from "../api-schemas";
import { markdownPath } from "../urls";

/** Reads one published file, for example /api/v1/effects.json. */
export type Read = (path: string) => Promise<string | null>;

/** Our own build output, validated against its schema at publication time. */
export async function collection<N extends CollectionName>(read: Read, name: N) {
  const text = await read(`/api/v1/${name}.json`);
  if (text === null) throw new Error("Missing published collection: " + name);
  return (JSON.parse(text) as { items: ApiItem<N>[] }).items;
}

/** The Markdown twin of a page, from its address, its path or the path of its .md file. */
export async function page(read: Read, address: string) {
  const url = URL.parse(address, "https://site.invalid");
  if (!url) return null;
  // A path starting with two slashes would name another host.
  const path = url.pathname.replace(/^\/+/, "/").replace(/\.md$/, "");
  const clean = path === "/index" ? "/" : path.replace(/(.)\/$/, "$1");
  return read(markdownPath(clean));
}
