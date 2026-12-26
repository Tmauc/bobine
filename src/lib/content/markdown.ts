import { Parser, Renderer, type Token, type Tokens } from "marked";
import { isLabTool, type LabToolId } from "../../config/navigation";
import type { Reference } from "./sources";

const diagrams = import.meta.glob<string>("../../diagrams/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});
function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function drawDiagram({ href, text }: Tokens.Image) {
  const name = /^diagram:([\w-]+)$/.exec(href)?.[1];
  const svg = diagrams["../../diagrams/" + String(name) + ".svg"];
  if (!svg) throw Error("Unknown diagram: " + href);
  return `<figure class="diagram">${svg}<figcaption>${escapeHtml(text)}</figcaption></figure>`;
}

/** Tables keep explicit roles because small screens lay each row out as a labelled block. */
function drawTable(renderer: Renderer, { header, rows }: Tokens.Table) {
  const inline = (tokens: Token[]) => renderer.parser.parseInline(tokens);
  const head = header.map(({ tokens }) => `<th role="columnheader">${inline(tokens)}</th>`);
  const body = rows.map((row) => {
    const cells = row.map(
      ({ tokens }, column) =>
        `<td role="cell" data-label="${escapeHtml(header[column]?.text ?? "")}">` +
        `<div>${inline(tokens)}</div></td>`,
    );
    return `<tr role="row">${cells.join("")}</tr>`;
  });
  return (
    '<div class="scroll" role="region" aria-label="Tableau" tabindex="0"><table role="table">' +
    `<thead role="rowgroup"><tr role="row">${head.join("")}</tr></thead>` +
    `<tbody role="rowgroup">${body.join("")}</tbody></table></div>`
  );
}

/** Id of the lab module when the block is a `::lab{id="..."}` marker alone on its line. */
export function labMarker(token: Token): LabToolId | undefined {
  if (token.type !== "paragraph") return undefined;
  const id = /^::lab\{id="([a-z0-9-]+)"\}$/.exec(token.raw.trim())?.[1];
  if (id === undefined) return undefined;
  if (!isLabTool(id)) throw Error("Unknown lab module: " + id);
  return id;
}

/** Chapter Markdown to HTML. `cite` resolves each outside link and records it. */
export function createChapterParser(cite: (href: string) => Reference) {
  const renderer = new Renderer();
  const paragraph = renderer.paragraph.bind(renderer);
  const listItem = renderer.listitem.bind(renderer);
  renderer.html = ({ text }) => escapeHtml(text);
  renderer.image = drawDiagram;
  renderer.table = (token) => drawTable(renderer, token);
  renderer.link = ({ href, text }) => {
    const label = escapeHtml(text);
    if (/^\/(?!\/)|^#/.test(href)) return `<a href="${escapeHtml(href)}">${label}</a>`;
    cite(href);
    return `<a class="citation" href="${escapeHtml(href)}">${label}</a>`;
  };
  renderer.paragraph = (token) => {
    const [only] = token.tokens;
    if (token.tokens.length === 1 && only?.type === "image")
      return drawDiagram(only as Tokens.Image);
    return paragraph(token);
  };
  renderer.listitem = (token) =>
    token.task
      ? listItem(token)
          .replace("<li>", '<li class="check"><label>')
          .replace(/ disabled(="")?/, "")
          .replace(/(<input[^>]*>)/, "$1<span>")
          .replace(/<\/li>\s*$/, "</span></label></li>")
      : listItem(token);
  return (tokens: Token[]) => Parser.parse(tokens, { renderer });
}
