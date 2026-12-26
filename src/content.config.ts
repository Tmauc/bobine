import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

function files(name: string, pattern = "**/*.json") {
  return glob({
    deferRender: true,
    base: "./src/content/" + name,
    pattern,
    generateId: ({ entry }) => entry.replace(/\.(json|md)$/, ""),
  });
}

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date();
const url = z.url({ protocol: /^https$/ });
const rank = z.int().min(1).max(3);
const related = z.array(slug);
const clip = z
  .strictObject({
    author: text,
    url,
    start: z.number().nonnegative().nullable(),
    end: z.number().positive().nullable(),
    observed: text.nullable(),
    confident: z.boolean().nullable(),
  })
  .refine(({ start, end }) => end === null || start === null || end > start, "Invalid time range");

export const collections = {
  chapters: defineCollection({
    loader: files("chapters", "**/*.md"),
    schema: z.strictObject({
      title: text,
      description: text,
      slug,
      guide: z.enum(["editing", "grading"]),
      track: text,
      order: z.int().positive(),
      level: rank,
      updated: date,
    }),
  }),
  effects: defineCollection({
    loader: files("effects"),
    schema: z.strictObject({
      slug,
      type: text,
      name: text,
      nameEn: text,
      summary: text,
      when: text,
      shooting: z.string(),
      steps: z.array(text).min(1),
      avoid: text,
      difficulty: rank,
      mustHave: rank,
      studioOnly: z.boolean(),
      recipeStatus: z.enum(["tutorial", "reconstructed", "verified"]),
      tutorials: z.array(clip),
      examples: z.array(clip),
      demo: slug.optional(),
      related,
    }),
  }),
  glossary: defineCollection({
    loader: files("glossary"),
    schema: z.strictObject({
      slug,
      term: text,
      termEn: text,
      definition: text,
      example: text.optional(),
      related,
      sources: z.array(text),
    }),
  }),
  creators: defineCollection({
    loader: files("creators"),
    schema: z.strictObject({
      slug,
      name: text,
      role: text,
      platforms: z.array(url),
      bio: text,
      teaches: z.array(text),
      sourcesNote: text,
    }),
  }),
  sources: defineCollection({
    loader: files("sources"),
    schema: z.strictObject({
      platform: z.enum(["youtube", "tiktok", "web"]),
      title: text,
      author: text,
      url,
      published: date.nullable(),
      accessed: date,
    }),
  }),
  resources: defineCollection({
    loader: files("resources"),
    schema: z.strictObject({
      name: text,
      url,
      category: text,
      pricing: text,
      license: text,
      summary: text,
      checked: date,
      checkUrl: url,
    }),
  }),
};
