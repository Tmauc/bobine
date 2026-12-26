import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { schemas } from "./lib/content/schemas";

function files(name: string, pattern = "**/*.json") {
  return glob({
    deferRender: true,
    base: "./src/content/" + name,
    pattern,
    generateId: ({ entry }) => entry.replace(/\.(json|md)$/, ""),
  });
}

export const collections = {
  chapters: defineCollection({ loader: files("chapters", "**/*.md"), schema: schemas.chapters }),
  workshops: defineCollection({ loader: files("workshops"), schema: schemas.workshops }),
  troubleshooting: defineCollection({
    loader: files("troubleshooting"),
    schema: schemas.troubleshooting,
  }),
  effects: defineCollection({ loader: files("effects"), schema: schemas.effects }),
  glossary: defineCollection({ loader: files("glossary"), schema: schemas.glossary }),
  creators: defineCollection({ loader: files("creators"), schema: schemas.creators }),
  sources: defineCollection({ loader: files("sources"), schema: schemas.sources }),
  "resolve-features": defineCollection({
    loader: files("resolve-features"),
    schema: schemas["resolve-features"],
  }),
  resources: defineCollection({ loader: files("resources"), schema: schemas.resources }),
};
