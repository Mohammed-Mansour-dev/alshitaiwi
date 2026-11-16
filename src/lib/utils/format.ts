/** Small class-name joiner (avoids an extra dependency). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Formats an ISO date string for the active locale. */
export function formatDate(
  iso: string | undefined,
  locale: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en", {
    numberingSystem: "latn",
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  }).format(date);
}

/** Clamps a number between bounds. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Normalizes Arabic/English search strings (lenient matching). */
export function normalizeSearch(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[ًٌٍَُِّْ]/g, "");
}
