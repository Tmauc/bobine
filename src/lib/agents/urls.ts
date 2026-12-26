import { SITE_CONFIG } from "../../config/site";

export const absolute = (path: string) => SITE_CONFIG.defaultSiteUrl + path;
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : path + ".md");

const TWINNED =
  /^\/(?:(?:montage|etalonnage|effets|glossaire|createurs)(?:\/[^/]+)?|sources|agents)?$/;

/** The Markdown twin of an HTML page, when it has one. */
export function markdownTwin(path: string) {
  return TWINNED.test(path || "/") ? markdownPath(path || "/") : undefined;
}
