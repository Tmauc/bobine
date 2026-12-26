import { LOCALES, type Locale, type LocaleConfig } from "./types";

export { LOCALES };

export const DEFAULT_LOCALE: Locale = "fr";

export const LOCALE_CONFIGS: Record<Locale, LocaleConfig> = {
  en: {
    code: "en",
    bcp47: "en-US",
    shortLabel: "EN",
    englishName: "English",
    pathPrefix: "/en",
  },
  fr: {
    code: "fr",
    bcp47: "fr-FR",
    shortLabel: "FR",
    englishName: "French",
    pathPrefix: "",
  },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return DEFAULT_LOCALE;
  const base = value.toLowerCase().split(/[-_]/)[0] ?? "";
  return isLocale(base) ? base : DEFAULT_LOCALE;
}

export function localizedPath(locale: Locale, subPath: string): string {
  return LOCALE_CONFIGS[locale].pathPrefix + "/" + subPath.replace(/^\/+/, "");
}
