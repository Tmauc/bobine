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
  id: "raccord",
  name: "Raccord",
  defaultSiteUrl: "https://raccord.example",
  authorName: "Éditeur à renseigner",
  contactEmail: "contact-a-renseigner@example.invalid",
  themeColor: "#1b1b1b",
  cookiePrefix: "raccord",
  hstsIncludeSubdomains: false,
};
