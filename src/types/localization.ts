/**
 * Localization primitives shared across the app.
 *
 * Additional locales can be added later (e.g. when WooCommerce controls the
 * available languages) without restructuring the app: every user-facing string
 * either lives in a dictionary (src/lib/localization/dictionaries) or in a
 * `LocalizedText` pair inside the data layer.
 */

export const LOCALES = ["ar", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export type Direction = "rtl" | "ltr";

/** Default locale for the storefront (Arabic is the primary language). */
export const DEFAULT_LOCALE: Locale = "ar";

export interface LocalizedText {
  ar: string;
  en: string;
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localeDirection(locale: Locale): Direction {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Picks the string matching the active locale (falls back to Arabic). */
export function pickLocalized(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return "";
  return text[locale] ?? text.ar;
}
