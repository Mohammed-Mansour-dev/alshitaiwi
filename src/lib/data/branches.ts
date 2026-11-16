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
    name: { ar: "فرع صنعاء الرئيسي", en: "Sana'a Main Branch" },
    city: { ar: "صنعاء", en: "Sana'a" },
    address: {
      ar: "شارع تجريبي — حي تجريبي، صنعاء (بانتظار العنوان الرسمي)",
      en: "Demo street — demo district, Sana'a (official address pending)",
    },
    phone: "+967 7XX XXX 001",
    hours: { ar: "السبت - الخميس: ٩ص - ٩م (تجريبي)", en: "Sat – Thu: 9 AM – 9 PM (demo)" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sana%27a+Yemen",
    image: "/images/branches/br-sanaa.jpg",
    accent: "#3A332D",
    isPlaceholder: true,
  },
  {
    id: "aden",
    slug: "aden",
    name: { ar: "فرع عدن", en: "Aden Branch" },
    city: { ar: "عدن", en: "Aden" },
    address: {
      ar: "شارع تجريبي — حي تجريبي، عدن (بانتظار العنوان الرسمي)",
      en: "Demo street — demo district, Aden (official address pending)",
    },
    phone: "+967 7XX XXX 002",
    hours: { ar: "السبت - الخميس: ١٠ص - ١٠م (تجريبي)", en: "Sat – Thu: 10 AM – 10 PM (demo)" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Aden+Yemen",
    image: "/images/branches/br-aden.jpg",
    accent: "#8A6D3B",
    isPlaceholder: true,
  },
  {
    id: "taiz",
    slug: "taiz",
    name: { ar: "فرع تعز", en: "Taiz Branch" },
    city: { ar: "تعز", en: "Taiz" },
    address: {
      ar: "شارع تجريبي — حي تجريبي، تعز (بانتظار العنوان الرسمي)",
      en: "Demo street — demo district, Taiz (official address pending)",
    },
    phone: "+967 7XX XXX 003",
    hours: { ar: "السبت - الخميس: ٩ص - ٨م (تجريبي)", en: "Sat – Thu: 9 AM – 8 PM (demo)" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Taiz+Yemen",
    image: "/images/branches/br-taiz.jpg",
    accent: "#B89A63",
    isPlaceholder: true,
  },
  {
    id: "hudayda",
    slug: "hudayda",
    name: { ar: "فرع الحديدة", en: "Al-Hudayda Branch" },
    city: { ar: "الحديدة", en: "Al-Hudayda" },
    address: {
      ar: "شارع تجريبي — حي تجريبي، الحديدة (بانتظار العنوان الرسمي)",
      en: "Demo street — demo district, Al-Hudayda (official address pending)",
    },
    phone: "+967 7XX XXX 004",
    hours: { ar: "السبت - الخميس: ٩ص - ٩م (تجريبي)", en: "Sat – Thu: 9 AM – 9 PM (demo)" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Al+Hudaydah+Yemen",
    image: "/images/branches/br-hudayda.jpg",
    accent: "#81766C",
    isPlaceholder: true,
  },
];

export function getBranchBySlug(slug: string): Branch | undefined {
  return BRANCHES.find((b) => b.slug === slug);
}
