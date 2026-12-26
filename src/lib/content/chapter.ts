import { Marked, Renderer } from "marked";
import { getSources, type Reference } from "./sources";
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

export async function renderChapter(body: string) {
  const lookup = await getSources();
  const references = new Map<string, Reference>();
  const renderer = new Renderer();
  const table = renderer.table.bind(renderer);
  renderer.table = (token) =>
    '<div class="scroll" role="region" aria-label="Tableau" tabindex="0">' +
    table(token) +
    "</div>";
  renderer.html = ({ text }) => escapeHtml(text);
  renderer.link = ({ href, text }) => {
    if (/^\/(?!\/)|^#/.test(href))
      return '<a href="' + escapeHtml(href) + '">' + escapeHtml(text) + "</a>";
    const ref = lookup(href);
    if (!references.has(ref.source.url)) references.set(ref.source.url, ref);
    return '<a class="citation" href="' + escapeHtml(href) + '">' + escapeHtml(text) + "</a>";
  };
  renderer.image = ({ href, text }) => {
    const name = /^diagram:([\w-]+)$/.exec(href)?.[1];
    const svg = diagrams["../../diagrams/" + String(name) + ".svg"];
    if (!svg) throw Error("Unknown diagram: " + href);
    return (
      '<span class="diagram" tabindex="0" role="region" aria-label="Schéma">' +
      svg +
      "<span>" +
      escapeHtml(text) +
      "</span></span>"
    );
  };
  const paragraph = renderer.paragraph.bind(renderer);
  renderer.paragraph = (token) => {
    const lab = /^::lab\{id="([a-z0-9-]+)"\}$/.exec(token.text)?.[1];
    if (lab) return '<a href="/labo/' + lab + '">Ouvrir le module interactif</a>';
    return paragraph(token);
  };
  const listItem = renderer.listitem.bind(renderer);
  renderer.listitem = (token) =>
    token.task
      ? listItem(token)
          .replace("<li>", "<li><label>")
          .replace(/ disabled(="")?/, "")
          .replace("</li>", "</label></li>")
      : listItem(token);
  const html = new Marked({ renderer }).parse(body, { async: false });
  return { html, references: Array.from(references.values()) };
}
