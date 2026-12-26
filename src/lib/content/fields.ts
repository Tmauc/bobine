import { z } from "astro/zod";
export const text = z.string().trim().min(1);
export const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const date = z.iso.date();
export const url = z.url({ protocol: /^https$/ });
export const rank = z.int().min(1).max(3);
