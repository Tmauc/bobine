import { z } from "astro/zod";
import { schemas } from "../content/schemas";

const id = z.string();
const link = z.url();
const links = { id, pageUrl: link, markdownUrl: link };

/** One item of each collection, as the API publishes it. Built on the content schemas. */
const itemSchemas = {
  chapters: schemas.chapters.extend(links),
  effects: schemas.effects.extend(links),
  workshops: schemas.workshops.extend(links),
  glossary: schemas.glossary.extend(links),
  creators: schemas.creators.extend(links),
  sources: schemas.sources.extend({ id }),
  "resolve-features": schemas["resolve-features"].extend({ id }),
  search: z.strictObject({
    pageUrl: link,
    markdownUrl: link,
    kind: z.enum(["chapter", "workshop", "effect", "term", "creator", "index", "reference"]),
    title: z.string(),
    summary: z.string(),
    keywords: z.array(z.string()),
  }),
};
export type CollectionName = keyof typeof itemSchemas;
export type ApiItem<N extends CollectionName> = z.infer<(typeof itemSchemas)[N]>;

export const envelope = (name: CollectionName) =>
  z.strictObject({
    version: z.string(),
    count: z.int().nonnegative(),
    items: z.array(itemSchemas[name]),
  });

export const jsonSchema = (name: CollectionName) => z.toJSONSchema(envelope(name), { io: "input" });
