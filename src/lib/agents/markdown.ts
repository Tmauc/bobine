import { isLabTool, labPath } from "../../config/navigation";
import { absolute, markdownPath, markdownTwin } from "./urls";

export interface Doc {
  /** Path of the HTML page, or of the Markdown file without its extension. */
  path: string;
  kind: "chapter" | "workshop" | "effect" | "term" | "creator" | "index" | "reference";
  title: string;
  summary: string;
  verification: string;
  sources: string[];
  updated?: string;
  checked?: string;
  /** True when no HTML page exists: the Markdown file is then the canonical address. */
  markdownOnly?: boolean;
  keywords?: string[];
  body: string;
}

export const canonicalUrl = (doc: Doc) =>
  absolute(doc.markdownOnly ? markdownPath(doc.path) : doc.path);

export const link = (label: string, path: string) =>
  `[${label.replace(/[[\]]/g, "")}](${absolute(markdownPath(path))})`;

/** JSON strings and arrays are valid YAML, so no serialiser is needed. */
export function renderDoc(doc: Doc) {
  const meta = {
    title: doc.title,
    description: doc.summary,
    url: canonicalUrl(doc),
    updated: doc.updated,
    checked: doc.checked,
    verification: doc.verification,
    sources: doc.sources,
  };
  const head = Object.entries(meta)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${head.join("\n")}\n---\n\n# ${doc.title}\n\n${doc.body.trim()}\n`;
}

/** Site-only syntax (diagrams, lab markers, relative links) turned into plain Markdown. */
export function plainMarkdown(body: string) {
  return body
    .replace(/!\[([^\]]*)\]\(diagram:[\w-]+\)/g, "> Schéma, visible sur la page web : $1")
    .replace(
      /^::lab\{id="([a-z0-9-]+)"\}$/gm,
      (_, id: string) =>
        "Module interactif, à ouvrir dans un navigateur : " +
        absolute(isLabTool(id) ? labPath(id) : "/labo"),
    )
    .replace(/\]\((\/[^)#\s]*)(#[^)\s]*)?\)/g, (_, path: string, hash = "") => {
      return `](${absolute(markdownTwin(path) ?? path)}${String(hash)})`;
    });
}

export const outsideLinks = (body: string) =>
  Array.from(new Set(Array.from(body.matchAll(/\]\((https:\/\/[^)\s]+)\)/g), (m) => m[1] ?? "")));
