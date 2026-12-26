import { Marked, type Token } from "marked";
import type { LabToolId } from "../../config/navigation";
import { createChapterParser, labMarker } from "./markdown";
import { introducePeople } from "./mentions";
import { mapMarker, type MapView } from "../screen/maps";
import { getSources, type Reference } from "./sources";
import { typeset } from "./typeset";

interface Part {
  id: string;
  title: string;
  tokens: Token[];
}

function anchor(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Cut the chapter at each second-level heading. What comes first is the introduction. */
function split(tokens: Token[]): Part[] {
  const parts: Part[] = [{ id: "introduction", title: "Introduction", tokens: [] }];
  for (const token of tokens) {
    if (token.type === "heading" && token.depth === 2) {
      const title = String(token.text).replace(/[`*]/g, "");
      parts.push({ id: anchor(title), title, tokens: [] });
    } else parts.at(-1)?.tokens.push(token);
  }
  return parts.filter(({ tokens: content }) => content.some(({ type }) => type !== "space"));
}

type Block = { html: string } | { lab: LabToolId } | { screen: MapView };

/** Text runs, lab modules and screen maps in reading order: modules are components, not HTML strings. */
function toBlocks(tokens: Token[], parse: (tokens: Token[]) => string): Block[] {
  const blocks: Block[] = [];
  let run: Token[] = [];
  const flush = () => {
    if (run.some(({ type }) => type !== "space")) blocks.push({ html: parse(run) });
    run = [];
  };
  for (const token of tokens) {
    const lab = labMarker(token);
    const screen = token.type === "paragraph" ? mapMarker(token.raw) : undefined;
    if (!lab && !screen) {
      run.push(token);
      continue;
    }
    flush();
    if (lab) blocks.push({ lab });
    if (screen) blocks.push({ screen });
  }
  flush();
  return blocks;
}

export async function renderChapter(body: string) {
  const lookup = await getSources();
  const references = new Map<string, Reference>();
  let cited: Reference[] = [];
  const parse = createChapterParser((href) => {
    const reference = lookup(href);
    cited.push(reference);
    if (!references.has(reference.source.url)) references.set(reference.source.url, reference);
    return reference;
  });
  // Authors write a backslash to show the key: doubled, Markdown no longer reads it as an escape.
  const source = typeset(introducePeople(body)).replaceAll("\\", "\\\\");
  const parts = split(new Marked().lexer(source)).map(({ id, title, tokens }) => {
    cited = [];
    const blocks = toBlocks(tokens, parse);
    const length = tokens.reduce((sum, { raw }) => sum + raw.length, 0);
    return {
      id,
      title,
      blocks,
      length,
      notes: Array.from(Map.groupBy(cited, (item) => item.source)),
    };
  });
  return { parts, references: Array.from(references.values()) };
}
export type ChapterPart = Awaited<ReturnType<typeof renderChapter>>["parts"][number];
