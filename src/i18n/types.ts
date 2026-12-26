export const LOCALES = ["en", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

export interface LocaleConfig {
  readonly code: Locale;
  readonly bcp47: string;
  readonly shortLabel: string;
  readonly englishName: string;
  readonly pathPrefix: string;
}

export type MessageDict = Record<string, string>;
