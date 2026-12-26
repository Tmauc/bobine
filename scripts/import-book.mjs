import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { format } from "prettier";

const book = resolve(process.argv[2] ?? "../book-montage/book");
const index = resolve(process.argv[3] ?? join(book, "../matiere/INDEX.md"));
const metadata = existsSync(index) ? readFileSync(index, "utf8") : "";
const accessed = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
const read = (file) => readFileSync(join(book, file), "utf8");
const slug = (value) =>
  value
    .toLowerCase()
    .replaceAll("œ", "oe")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const clean = (value) =>
  value
    .replace(/(\d)[–—](?=\d)/g, "$1 à ")
    .replace(/ *[–—] */g, ", ")
    .replace(/\s*; /g, ", ");
let created = 0;
const seen = new Set();

function save(file, content) {
  if (seen.has(file)) throw Error("Duplicate destination: " + file);
  seen.add(file);
  mkdirSync(dirname(file), { recursive: true });
  try {
    writeFileSync(file, content, { flag: "wx" });
    created++;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
}

async function saveData(collection, id, data) {
  if (!/^[\w.-]+$/.test(id)) throw Error("Invalid id: " + id);
  const file = "src/content/" + collection + "/" + id + ".json";
  if (!existsSync(file))
    save(file, await format(JSON.stringify(data), { parser: "json", printWidth: 100 }));
}

const youtube = new Map();
const topics = new Map();
for (const [, title, id, date] of metadata.matchAll(
  /^\| \[(.+)\]\(https:\/\/www.youtube.com\/watch\?v=([\w-]+)\) \| (\d*) /gm,
)) {
  youtube.set(id, {
    title: title === id ? "Entretien avec Claudio del Bravo" : title,
    published: date ? date.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") : null,
  });
}
for (const [, topic, id] of metadata.matchAll(
  /^\| [^|]+ — ([^|]+) \| .*?tiktok\/videos\/(\d+)\.mp4/gm,
))
  topics.set(id, topic);

const sources = new Map();
function source(platform, id, title, author, url, published = null) {
  const key = platform + "-" + id;
  const previous = sources.get(key);
  if (previous && (previous.url !== url || previous.author !== author))
    throw Error("Conflicting source: " + key);
  sources.set(key, { platform, title, author, url, published, accessed });
}

const authors = ["Jack l'Éditeur", "Chloé Tavel"];
for (const [part, table] of read("sources.md")
  .split(/^# Étalonnage/m)
  .entries()) {
  for (const [, title, id, date] of table.matchAll(
    /^\| \[(.+)\]\(https:\/\/youtu.be\/([\w-]+)\) \| (.*?) \|/gm,
  )) {
    const published = date.includes("/")
      ? date.split("/").reverse().join("-")
      : youtube.get(id)?.published;
    source("youtube", id, title, authors[part], "https://youtu.be/" + id, published);
  }
}

function registerLink(label, url) {
  const link = new URL(url);
  if (link.hostname === "youtu.be") {
    const id = link.pathname.slice(1);
    const info = youtube.get(id);
    if (!sources.has("youtube-" + id))
      source(
        "youtube",
        id,
        info?.title ?? "Vidéo " + id,
        authors[Number(label.startsWith("Chloé"))],
        link.origin + link.pathname,
        info?.published,
      );
  } else if (link.hostname === "www.tiktok.com") {
    const [, author, id] = link.pathname.match(/^\/@([\w.]+)\/video\/(\d+)$/);
    source("tiktok", id, topics.get(id) ?? "Vidéo de @" + author, author, url);
  } else {
    const id = createHash("sha256").update(url).digest("hex").slice(0, 12);
    source("web", id, label, link.hostname, url);
  }
}

function chapterBody(value) {
  return clean(value)
    .replace(/\.\.\/\.\.\/diagrams\/([\w-]+)\.svg/g, "diagram:$1")
    .replace(
      /^.*(?:appels privés|Tarifs publics de ses offres|Son site propose surtout du coaching).*\n/gm,
      "",
    )
    .replace("prévues dans tes quatre collections", "recensées")
    .replaceAll("ta collection", "la sélection")
    .replace(
      "La liste complète des vidéos longues est dans `sources.md`.",
      "[Consulte les sources](/sources).",
    )
    .replace("et des retours d'usage vérifiés dans `documentation.md`", "et des retours d’usage")
    .replace(
      /.*`\.txt` dans le dossier.*/g,
      "Les repères de l’entretien avec Claudio del Bravo proviennent des sous-titres incrustés.",
    );
}

const tracks = {
  montage: ["Tourner", "Raconter", "Façonner", "Progresser"],
  etalonnage: ["Comprendre", "Corriger", "Sculpter", "Créer un look", "Progresser"],
};
for (const [folder, labels] of Object.entries(tracks)) {
  for (const file of readdirSync(join(book, "chapters", folder)).filter(
    (f) => /^\d\d-[\w-]+\.md$/.test(f) && f !== "20-glossary.md",
  )) {
    const path = join("chapters", folder, file);
    const [heading, ...lines] = read(path).split("\n");
    const title = clean(heading.slice(2).trim());
    const body = chapterBody(lines.join("\n").trim());
    for (const [, label, url] of body.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g))
      registerLink(label, url);
    const order = Number(file.slice(0, 2));
    const first = body
      .split("\n")[0]
      .replace(/\[.*?\]\(.*?\)/g, "")
      .replace(/[*_`]/g, "")
      .trim();
    const description = first.startsWith("|")
      ? "Retrouve les termes de l’étalonnage en français et en anglais."
      : first.length > 180
        ? first.slice(0, 177).replace(/\s+\S*$/, "") + "…"
        : first;
    const data = {
      title,
      description,
      slug: slug(title),
      guide: folder === "montage" ? "editing" : "grading",
      track: labels[Math.floor(((order - 1) * labels.length) / 20)],
      order,
      level: order <= 5 ? 1 : order <= 12 ? 2 : 3,
      updated: accessed,
    };
    const frontmatter = Object.entries(data)
      .map(([k, v]) => k + ": " + JSON.stringify(v))
      .join("\n");
    save(join("src/content", path), "---\n" + frontmatter + "\n---\n\n" + body + "\n");
  }
}

for (const file of readdirSync(join(book, "diagrams")).filter((f) => /^[\w-]+\.svg$/.test(f))) {
  save(join("src/diagrams", file), read("diagrams/" + file));
}

function clip({ auteur, url, t, fin, vu, sur }) {
  registerLink(auteur, url);
  return {
    author: auteur,
    url,
    start: t ?? null,
    end: fin ?? null,
    observed: vu ? clean(vu) : null,
    confident: sur ?? null,
  };
}
for (const effect of JSON.parse(read("agents/effets.json"))) {
  await saveData("effects", slug(effect.en), {
    slug: effect.id,
    type: effect.type,
    name: clean(effect.nom),
    nameEn: effect.en,
    summary: clean(effect.resume),
    when: clean(effect.quand),
    shooting: clean(effect.tournage ?? ""),
    steps: effect.etapes.map(clean),
    avoid: clean(effect.eviter),
    difficulty: effect.difficulte,
    mustHave: effect.must,
    studioOnly: effect.studio,
    recipeStatus: effect.recette === "tuto" ? "tutorial" : "reconstructed",
    tutorials: effect.tutos.map(clip),
    examples: effect.exemples.map(clip),
    related: [],
  });
}
for (const [id, entry] of sources) await saveData("sources", id, entry);
console.log({ created, sources: sources.size });
