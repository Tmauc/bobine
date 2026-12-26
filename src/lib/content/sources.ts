import { getCollection, type CollectionEntry } from "astro:content";
type Source = CollectionEntry<"sources">["data"];
export interface Reference {
  source: Source;
  start?: number | null;
  end?: number | null;
}
async function sourceIndex() {
  const entries = await getCollection("sources");
  const byUrl = new Map(entries.map(({ data }) => [data.url, data]));
  const byId = new Map(entries.map(({ id, data }) => [id, data]));
  if (byUrl.size !== entries.length) throw Error("Duplicate source URL");
  return function lookup(key: string): Reference {
    const source = byId.get(key) ?? byUrl.get(key);
    if (source) return { source };
    const match = /^(https:\/\/youtu\.be\/[\w-]{11})\?t=(\d+)$/.exec(key);
    const video = byUrl.get(match?.[1] ?? "");
    if (!video || !match) throw Error("Unknown citation: " + key);
    return { source: video, start: Number(match[2]) };
  };
}

let cached: ReturnType<typeof sourceIndex> | undefined;
export function getSources() {
  if (import.meta.env.DEV) return sourceIndex();
  return (cached ??= sourceIndex());
}

export function timecode(seconds: number) {
  const tenths = Math.round(seconds * 10);
  return (
    String(Math.floor(tenths / 600)) +
    ":" +
    String(Math.floor(tenths / 10) % 60).padStart(2, "0") +
    (tenths % 10 ? "," + String(tenths % 10) : "")
  );
}
export function playerUrl({ source, start, end }: Reference) {
  const { hostname, pathname } = new URL(source.url);
  if (source.platform === "youtube" && hostname === "youtu.be" && /^\/[\w-]{11}$/.test(pathname)) {
    const player = new URL("https://www.youtube-nocookie.com/embed" + pathname);
    if (start != null) player.searchParams.set("start", String(Math.floor(start)));
    if (end != null) player.searchParams.set("end", String(Math.ceil(end)));
    return player.href;
  }
  const id = /^\/@[\w.]+\/video\/(\d+)$/.exec(pathname)?.[1];
  if (source.platform === "tiktok" && hostname === "www.tiktok.com" && id)
    return "https://www.tiktok.com/player/v1/" + id;
  if (source.platform !== "web") throw Error("Unsupported player URL: " + source.url);
  return null;
}
export function displayTitle({ title }: Source) {
  return title.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").trim();
}
