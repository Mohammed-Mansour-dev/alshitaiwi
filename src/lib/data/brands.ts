import type { LocalizedText } from "@/types";

/**
 * Demo brand list. AL-SHITAIWI PERFUMES is a fragrance retailer; the brand
 * names below are common oriental-perfume houses used as realistic demo data.
 * They are NOT confirmed as actual partners/suppliers of the business.
 */
export interface Brand {
  id: string;
  name: LocalizedText;
  origin?: LocalizedText;
}

export const BRANDS: Brand[] = [
  {
    id: "alshitaiwi",
    name: { ar: "الشيتيوي", en: "Al-Shitaiwi" },
    origin: { ar: "اليمن", en: "Yemen" },
  },
  {
    id: "lattafa",
    name: { ar: "لطافة", en: "Lattafa" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
  {
    id: "alharamain",
    name: { ar: "الحرمين", en: "Al Haramain" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
  {
    id: "swissarabian",
    name: { ar: "سويس أرابيان", en: "Swiss Arabian" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
  {
    id: "ardaalzaafaran",
    name: { ar: "أرض الظفران", en: "Ard Al Zaafaran" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
  {
    id: "armaf",
    name: { ar: "أرماف", en: "Armaf" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
  {
    id: "rasasi",
    name: { ar: "راساسي", en: "Rasasi" },
    origin: { ar: "الإمارات", en: "UAE" },
  },
];

export function getBrand(id: string): Brand | undefined {
  return BRANDS.find((b) => b.id === id);
}
