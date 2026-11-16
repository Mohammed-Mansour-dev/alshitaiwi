import ar from "./dictionaries/ar";
import en from "./dictionaries/en";
import type { Dictionary } from "./dictionaries/ar";
import type { Locale } from "@/types";

export type { Dictionary } from "./dictionaries/ar";

const dictionaries: Record<Locale, Dictionary> = {
  ar,
  en: en as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? ar;
}

export { dictionaries as ALL_DICTIONARIES };
