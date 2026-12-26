export interface SiteConfig {
  readonly id: string;
  readonly name: string;
  readonly defaultSiteUrl: string;
  readonly authorName: string;
  readonly contactEmail: string;
  readonly themeColor: string;
  readonly cookiePrefix: string;
  readonly hstsIncludeSubdomains: boolean;
}

/**
 * Single source of truth for site branding and defaults.
 */
export const SITE_CONFIG: SiteConfig = {
  id: "bobine",
  name: "Bobine",
  defaultSiteUrl: "https://bobine.mauc.ai",
  authorName: "Mauc",
  contactEmail: "contact@mauc.ai",
  themeColor: "#1b1b1b",
  cookiePrefix: "bobine",
  hstsIncludeSubdomains: false,
};
