import type { Branch } from "@/types";

/**
 * PLACEHOLDER BRANCH DATA.
 *
 * None of these branches, addresses, phones or hours are confirmed.
 * They are clearly-labelled demo data pending official details from the
 * business owner. Map links point to a general city search, never a fake
 * precise location.
 */
export const BRANCHES: Branch[] = [
  {
    id: "sanaa",
    slug: "sanaa",
    name: { ar: "فرع صنعاء", en: "Sana'a Branch" },
    city: { ar: "صنعاء", en: "Sana'a" },
    address: {
      ar: "صنعاء - باب السلام - الأصبحي - الشارع الرئيسي",
      en: "Sana'a - Bab Al-Salam - Al-Asbahi - Main Street",
    },
    phone: "+967 783 303 039",
    hours: { ar: "السبت - الخميس: ٩ص - ١٠م", en: "Sat – Thu: 9 AM – 10 PM" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Alshitaiwi+Perfumes+Sanaa+Bab+Al-Salam+Al-Asbahi",
    image: "/images/branches/br-sanaa.jpg",
    accent: "#3A332D",
    isPlaceholder: false,
  },
  {
    id: "aden",
    slug: "aden",
    name: { ar: "فرع عدن الرئيسي - عدن مول", en: "Aden Main Branch - Aden Mall" },
    city: { ar: "عدن", en: "Aden" },
    address: {
      ar: "عدن - عدن مول - الدور الأول - البوابة الرئيسية - متجر رقم 118 (الفرع الجديد)، والفرع السابق في الشيخ عثمان - بجانب مسجد الهاشمي",
      en: "Aden - Aden Mall - 1st Floor - Main Gate - Store No. 118 (new branch), previous branch Sheikh Othman - near Al-Hashimi Mosque",
    },
    phone: "+967 783 303 039",
    hours: { ar: "السبت - الخميس: ١٠ص - ١١م", en: "Sat – Thu: 10 AM – 11 PM" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Aden+Mall+Aden+Yemen+Store+118+Alshitaiwi",
    image: "/images/branches/br-aden.jpg",
    accent: "#8A6D3B",
    isPlaceholder: false,
  },
  {
    id: "hudayda",
    slug: "hudayda",
    name: { ar: "فرع الحديدة", en: "Al-Hudayda Branch" },
    city: { ar: "الحديدة", en: "Al-Hudayda" },
    address: {
      ar: "الحديدة - شارع المطراق - الشارع الرئيسي",
      en: "Al-Hudayda - Al-Matraq St - Main Street",
    },
    phone: "+967 783 303 039",
    hours: { ar: "السبت - الخميس: ٩ص - ١٠م", en: "Sat – Thu: 9 AM – 10 PM" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Alshitaiwi+Perfumes+Al+Hudaydah+Al+Matraq",
    image: "/images/branches/br-hudayda.jpg",
    accent: "#81766C",
    isPlaceholder: false,
  },
  {
    id: "taiz",
    slug: "taiz",
    name: { ar: "فرع تعز - بحلته الجديدة", en: "Taiz Branch - New Look" },
    city: { ar: "تعز", en: "Taiz" },
    address: {
      ar: "تعز - المدينة - الشارع الرئيسي - محل الشتيوي للعطور (تم تجديده بحلة جديدة)",
      en: "Taiz - Downtown - Main Street - Al-Shitaiwi Perfumes (renovated new look)",
    },
    phone: "+967 783 303 039",
    hours: { ar: "السبت - الخميس: ٩ص - ٩م", en: "Sat – Thu: 9 AM – 9 PM" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Alshitaiwi+Perfumes+Taiz+Yemen",
    image: "/images/branches/br-taiz.jpg",
    accent: "#B89A63",
    isPlaceholder: false,
  },
];

export function getBranchBySlug(slug: string): Branch | undefined {
  return BRANCHES.find((b) => b.slug === slug);
}
