import { z } from "astro/zod";
import records from "./asset-credits.json" with { type: "json" };

const text = z.string().trim().min(1);
const credit = z.strictObject({
  id: text,
  files: z.array(text).min(1),
  title: text,
  author: text,
  sourceUrl: z.url(),
  license: text,
  licenseUrl: z.url(),
  modifications: text,
  accessed: z.iso.date(),
  attribution: text,
});
export const credits = z.array(credit).parse(records);
