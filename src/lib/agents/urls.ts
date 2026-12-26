import { SITE_CONFIG } from "../../config/site";

export const absolute = (path: string) => SITE_CONFIG.defaultSiteUrl + path;
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : path + ".md");

const TWINNED =
  /^\/(?:(?:parcours|montage|etalonnage|effets|ateliers|glossaire|createurs)(?:\/[^/]+)?|sources|agents|depannage|ecran)?$/;

/** Pages whose Markdown twin lives under another address. */
const ELSEWHERE: Partial<Record<string, string>> = {
  "/gratuit-ou-studio": "/agents/fonctions-resolve.md",
};

/** The Markdown twin of an HTML page, when it has one. */
export function markdownTwin(path: string) {
  if (ELSEWHERE[path]) return ELSEWHERE[path];
  return TWINNED.test(path || "/") ? markdownPath(path || "/") : undefined;
}
