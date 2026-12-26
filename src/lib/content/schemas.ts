import { z } from "astro/zod";
import { date, rank, slug, text, url } from "./fields.ts";
import { workshopSchema } from "./workshop-schema.ts";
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

export const schemas = {
  chapters: z.strictObject({
    title: text,
    /** Search result title, when the on-page heading alone does not say enough. */
    seoTitle: text.optional(),
    description: text,
    slug,
    guide: z.enum(["editing", "grading"]),
    track: text,
    order: z.int().positive(),
    level: rank,
    updated: date,
  }),
  effects: z.strictObject({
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
  workshops: workshopSchema,
  /** One problem, as the reader would say it. Menu names are written *like this*. */
  troubleshooting: z.strictObject({
    slug,
    problem: text,
    group: z.enum(["Ouvrir et lire", "Image", "Couleur", "Son", "Montage", "Export"]),
    order: z.int().positive(),
    /** Other ways to say it, for the search only. */
    words: text,
    cause: text,
    action: text,
    check: text,
    /** Second most likely cause, with its own move. */
    next: text,
    /** "guide/order" of the chapter that explains it in full. */
    chapter: z.string().regex(/^(editing|grading)\/\d+$/),
    /** Pages of the Resolve 21 reference manual. */
    pages: z.array(z.int().positive()),
    /** Where to look: zones of one screen map. */
    map: z.strictObject({ page: slug, zones: z.array(slug).min(1) }).optional(),
  }),
  glossary: z.strictObject({
    slug,
    term: text,
    termEn: text,
    definition: text,
    example: text.optional(),
    related,
    sources: z.array(text),
  }),
  creators: z.strictObject({
    slug,
    name: text,
    role: text,
    platforms: z.array(url),
    bio: text,
    teaches: z.array(text),
    sourcesNote: text,
  }),
  sources: z.strictObject({
    platform: z.enum(["youtube", "tiktok", "web"]),
    title: text,
    author: text,
    url,
    published: date.nullable(),
    accessed: date,
  }),
  "resolve-features": z.strictObject({
    name: text,
    nameEn: text,
    category: z.enum([
      "ai",
      "color",
      "delivery",
      "edit",
      "effects",
      "fairlight",
      "fusion",
      "hdr",
      "workflow",
    ]),
    availability: z.enum(["free", "studio", "unknown"]),
    note: text,
    sources: z
      .array(z.strictObject({ title: text, url, page: z.int().positive(), version: text }))
      .min(1),
    checked: date,
  }),
  resources: z.strictObject({
    name: text,
    url,
    // Listed in the order the page shows them.
    category: z.enum([
      "Logiciels",
      "Bruitages",
      "Musiques",
      "Polices",
      "LUT",
      "Plans libres",
      "Apprendre",
      "Matériel de contrôle",
    ]),
    pricing: text,
    license: text,
    summary: text,
    checked: date,
    checkUrl: url,
  }),
};
