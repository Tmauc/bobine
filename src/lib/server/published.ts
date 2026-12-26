import { env } from "cloudflare:workers";

interface Assets {
  fetch: (url: URL) => Promise<Response>;
}
const bindings: Record<string, unknown> = env;

/** Reads one file of the site, or null when it does not exist. */
export async function readPublished(path: string, base: URL): Promise<string | null> {
  const target = new URL(path, base);
  // The dev server has no built assets: it renders the same files on demand.
  const response = await (import.meta.env.DEV
    ? fetch(target)
    : (bindings.ASSETS as Assets).fetch(target));
  return response.ok ? response.text() : null;
}
