import { information, references, sections } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";
import { LOCALE_CONFIGS, localizedPath } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";

/** What a page is, when it is more than a plain page. Only facts shown on it. */
export interface PageSubject {
  /** The visible heading of a page that sits under a rubric. */
  heading?: string;
  type?: "TechArticle" | "DefinedTerm";
  modified?: string;
}

const RUBRICS: Partial<Record<string, string>> = { ...sections, ...references, ...information };

function breadcrumb(origin: string, path: string, heading?: string) {
  const [, rubric = "", page] = path.split("/");
  const label = RUBRICS[rubric];
  if (!label) return [];
  const trail = [
    { name: "Accueil", path: "/" },
    { name: label, path: "/" + rubric },
    ...(page && heading ? [{ name: heading, path }] : []),
  ];
  return [
    {
      "@type": "BreadcrumbList",
      itemListElement: trail.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: step.name,
        item: origin + step.path,
      })),
    },
  ];
}

export function buildSiteJsonLd(
  siteUrl: string,
  locale: Locale,
  subPath: string,
  pageTitle: string,
  description: string,
  { heading, type, modified }: PageSubject = {},
): Record<string, unknown> {
  const origin = siteUrl.replace(/\/$/, "");
  const canonical = `${origin}${localizedPath(locale, subPath)}`;
  const inLanguage = LOCALE_CONFIGS[locale].bcp47;
  const publisher = { "@type": "Person", name: SITE_CONFIG.authorName };
  const subject = { name: heading, description, inLanguage, url: canonical };
  const subjects = {
    // No author and no first publication date: neither is stated on the page.
    TechArticle: {
      ...subject,
      "@type": "TechArticle",
      headline: heading,
      ...(modified && { dateModified: modified }),
      publisher,
      mainEntityOfPage: { "@id": `${canonical}#webpage` },
    },
    DefinedTerm: { ...subject, "@type": "DefinedTerm", inDefinedTermSet: `${origin}/glossaire` },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: SITE_CONFIG.name,
        inLanguage,
        publisher,
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: pageTitle,
        description,
        inLanguage,
        isPartOf: { "@id": `${origin}/#website` },
      },
      ...breadcrumb(origin, subPath, heading),
      ...(type && heading ? [subjects[type]] : []),
    ],
  };
}
