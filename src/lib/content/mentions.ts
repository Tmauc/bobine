const link = (name: string, slug: string) => `[${name}](/createurs/${slug})`;

/** Everyone quoted in the chapters: how they are named in prose, and who they are in three words. */
const PEOPLE = [
  {
    slug: "jack-l-editeur",
    name: /Jack(?: l['’]Éditeur)?/,
    shown: "Jack l'Éditeur",
    who: "monteur",
  },
  { slug: "chloe-tavel", name: /Chloé(?: Tavel)?/, shown: "Chloé Tavel", who: "étalonneuse" },
  { slug: "pile-et-face", name: /Maxime/, shown: "Maxime", who: "vidéaste de Pile et Face" },
  { slug: "pile-et-face", name: /Pile et Face/, shown: "Pile et Face", who: "chaîne de Maxime" },
  { slug: "loris", name: /Loris/, shown: "Loris", who: "créateur de tutoriels" },
  { slug: "creavision", name: /Creavision/, shown: "Creavision", who: "chaîne de tournage" },
  { slug: "cullen-kelly", name: /Cullen Kelly/, shown: "Cullen Kelly", who: "étalonneur" },
  { slug: "darren-mostyn", name: /Darren Mostyn/, shown: "Darren Mostyn", who: "étalonneur" },
  {
    slug: "jason-yadlovski",
    name: /Jason Yadlovski/,
    shown: "Jason Yadlovski",
    who: "créateur de tutoriels",
  },
  {
    slug: "this-guy-edits",
    name: /This Guy Edits/,
    shown: "This Guy Edits",
    who: "chaîne de montage",
  },
  {
    slug: "thomas-flight",
    name: /Thomas Flight/,
    shown: "Thomas Flight",
    who: "analyste de films",
  },
];

// Headings, code, links and source labels are left alone: only running prose introduces someone.
const SKIPPED = /^(?:#|::).*$|`[^`\n]*`|!?\[[^\]]*\](?:\([^)]*\))?/;
// "Maxime, de Pile et Face" already says where Maxime is from: only the trade is added.
const HOSTED = /Maxime, (de (?:la chaîne )?)Pile et Face/;
const NAMES = PEOPLE.map(({ name }) => `(?<![\\p{L}-])${name.source}(?![\\p{L}-])`);
const TOKENS = new RegExp([SKIPPED.source, HOSTED.source, ...NAMES].join("|"), "gmu");
// No closing comma when punctuation, a source, a table cell or the end of a line already follows.
const CLOSED = /^\s*(?:[,.;:!?)|*[]|$)/;

/** The first time a chapter names someone in its prose, say who speaks and link their page. */
export function introducePeople(body: string) {
  const known = new Set<string>();
  return body.replace(TOKENS, (found: string, ...rest: unknown[]) => {
    const offset = rest.at(-2) as number;
    const hosted = HOSTED.exec(found);
    const person = hosted
      ? PEOPLE.find(({ slug }) => slug === "pile-et-face")
      : PEOPLE.find(({ name }) => new RegExp(`^(?:${name.source})$`, "u").test(found));
    if (!person || known.has(person.slug)) return found;
    known.add(person.slug);
    if (hosted) return `Maxime, vidéaste ${hosted[1] ?? ""}${link("Pile et Face", person.slug)}`;
    const comma = CLOSED.test(body.slice(offset + found.length).split("\n", 1)[0] ?? "") ? "" : ",";
    return `${link(person.shown, person.slug)}, ${person.who}${comma}`;
  });
}
