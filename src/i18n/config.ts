export const locales = ["fr", "en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** A value that exists once per supported language. */
export type Localized<T = string> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** BCP 47 tags used for hreflang, Open Graph and html[lang]. */
export const localeTags: Record<Locale, string> = {
  fr: "fr-TN",
  en: "en",
  it: "it",
};

export const ogLocales: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
  it: "it_IT",
};

export const localeLabels: Record<Locale, { short: string; long: string }> = {
  fr: { short: "FR", long: "Français" },
  en: { short: "EN", long: "English" },
  it: { short: "IT", long: "Italiano" },
};

export const t = <T,>(value: Localized<T>, locale: Locale): T => value[locale];
