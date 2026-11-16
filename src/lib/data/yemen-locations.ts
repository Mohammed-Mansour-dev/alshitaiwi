import type { LocalizedText } from "@/types";

export interface YemenGovernorate {
  id: string;
  name: LocalizedText;
  districts: Array<{ id: string; name: LocalizedText }>;
}

/** Demo delivery coverage. Confirm these service areas with the carrier before launch. */
export const YEMEN_GOVERNORATES: YemenGovernorate[] = [
  { id: "aden", name: { ar: "عدن", en: "Aden" }, districts: [
    { id: "crater", name: { ar: "كريتر", en: "Crater" } },
    { id: "khormaksar", name: { ar: "خور مكسر", en: "Khormaksar" } },
    { id: "mansoura", name: { ar: "المنصورة", en: "Al Mansoura" } },
    { id: "sheikh-othman", name: { ar: "الشيخ عثمان", en: "Sheikh Othman" } },
    { id: "buraiqeh", name: { ar: "البريقة", en: "Al Buraiqeh" } },
  ] },
  { id: "sanaa", name: { ar: "أمانة العاصمة صنعاء", en: "Sana'a City" }, districts: [
    { id: "hadda", name: { ar: "حدة", en: "Hadda" } },
    { id: "old-city", name: { ar: "صنعاء القديمة", en: "Old City" } },
    { id: "sabaeen", name: { ar: "السبعين", en: "As Sabain" } },
    { id: "tahrir", name: { ar: "التحرير", en: "At Tahrir" } },
    { id: "bani-hawwat", name: { ar: "بني حوات", en: "Bani Hawat" } },
  ] },
  { id: "taiz", name: { ar: "تعز", en: "Taiz" }, districts: [
    { id: "al-qahirah", name: { ar: "القاهرة", en: "Al Qahirah" } },
    { id: "al-mudhaffar", name: { ar: "المظفر", en: "Al Mudhaffar" } },
    { id: "salh", name: { ar: "صالة", en: "Salh" } },
  ] },
  { id: "hudaydah", name: { ar: "الحديدة", en: "Al Hudaydah" }, districts: [
    { id: "hawak", name: { ar: "الحوك", en: "Al Hawak" } },
    { id: "mina", name: { ar: "الميناء", en: "Al Mina" } },
    { id: "hawak-north", name: { ar: "الحالي", en: "Al Hali" } },
  ] },
  { id: "ibb", name: { ar: "إب", en: "Ibb" }, districts: [
    { id: "ibb-city", name: { ar: "مدينة إب", en: "Ibb City" } },
    { id: "jiblah", name: { ar: "جبلة", en: "Jiblah" } },
    { id: "baadan", name: { ar: "بعدان", en: "Baadan" } },
  ] },
  { id: "hadramout", name: { ar: "حضرموت - المكلا", en: "Hadramout - Mukalla" }, districts: [
    { id: "mukalla", name: { ar: "المكلا", en: "Mukalla" } },
    { id: "fuwah", name: { ar: "فوة", en: "Fuwah" } },
    { id: "ghail-bawazir", name: { ar: "غيل باوزير", en: "Ghail Bawazir" } },
  ] },
  { id: "marib", name: { ar: "مأرب", en: "Marib" }, districts: [
    { id: "marib-city", name: { ar: "مدينة مأرب", en: "Marib City" } },
    { id: "al-jubah", name: { ar: "الجوبة", en: "Al Jubah" } },
  ] },
  { id: "lahj", name: { ar: "لحج", en: "Lahj" }, districts: [
    { id: "al-hawtah", name: { ar: "الحوطة", en: "Al Hawtah" } },
    { id: "tuban", name: { ar: "تبن", en: "Tuban" } },
  ] },
  { id: "bayda", name: { ar: "البيضاء", en: "Al Bayda" }, districts: [
    { id: "bayda-city", name: { ar: "مدينة البيضاء", en: "Al Bayda City" } },
    { id: "radman", name: { ar: "رداع", en: "Rada'a" } },
  ] },
];
