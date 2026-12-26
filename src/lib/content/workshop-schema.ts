import { z } from "astro/zod";
import { date, rank, slug, text, url } from "./fields.ts";
/** A publisher’s page or file, or a path of this site. */
const fileLink = z.union([url, text.regex(/^\/(?!\/)[\w./-]+$/)]);
const download = z.strictObject({
  name: text,
  author: text,
  use: text,
  file: fileLink,
  page: fileLink,
  format: text,
  size: text,
  license: text,
  terms: text,
  checked: date,
});
const step = z.strictObject({
  title: text,
  /** Menu names are written *like this*. */
  actions: z.array(text).min(1),
  see: text,
  /** Pages of the Resolve 21 reference manual. */
  pages: z.array(z.int().positive()),
  /** "guide/order" of the chapter that helps at this moment. */
  chapter: z
    .string()
    .regex(/^(editing|grading)\/\d+$/)
    .optional(),
});
export const workshopSchema = z.strictObject({
  slug,
  title: text,
  description: text,
  result: text,
  order: z.int().positive(),
  section: z.enum(["montage", "etalonnage"]),
  level: rank,
  duration: text,
  updated: date,
  /** Guided routes that include this workshop. */
  routes: z.array(slug),
  gear: z.array(text).min(1),
  downloads: z.array(download),
  shooting: z
    .strictObject({
      intro: text,
      shots: z
        .array(z.strictObject({ name: text, action: text, seconds: z.int().positive() }))
        .min(1),
    })
    .optional(),
  steps: z.array(step).min(3),
  troubleshooting: z.array(z.strictObject({ problem: text, fix: text })).min(1),
  criteria: z.array(text).min(1),
  harder: z.strictObject({ title: text, text }),
});
