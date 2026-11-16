import type { Collection } from "@/types";

/** Demo collections — to be replaced by WooCommerce-managed collections. */
export const COLLECTIONS: Collection[] = [
  {
    id: "royal-oud",
    slug: "royal-oud",
    name: { ar: "مجموعة العود الملكي", en: "Royal Oud Collection" },
    description: {
      ar: "أعماق العود الشرقي في تركيبات فاخرة — للمجالس والليالي المميزة.",
      en: "The depths of oriental oud in luxurious compositions — for majlis and memorable evenings.",
    },
    image: "/images/collections/col-royal-oud.jpg",
    accent: "#4A342A",
    productIds: [
      "p01", // Royal Oud
      "p07", // Cambodi Oud Dehn
      "p06", // Aged Bakhoor
      "p15", // Yemeni Oud
      "p13", // Island Amber
      "p20", // Berry Oud
    ],
  },
  {
    id: "oriental-heritage",
    slug: "oriental-heritage",
    name: { ar: "عبق الشرق", en: "Oriental Heritage" },
    description: {
      ar: "عنبر ومسك وزعفران — توقيع شرقي أصيل يدوم طويلاً.",
      en: "Amber, musk and saffron — an authentic oriental signature that lasts.",
    },
    image: "/images/collections/col-oriental.jpg",
    accent: "#8A6D3B",
    productIds: [
      "p02", // Evening Amber
      "p03", // Night Musk
      "p04", // Royal Saffron
      "p10", // Amber Candy
      "p14", // White Musk
      "p19", // Ramadan Nights
    ],
  },
  {
    id: "french-elegance",
    slug: "french-elegance",
    name: { ar: "أناقة فرنسية", en: "French Elegance" },
    description: {
      ar: "تركيبات فرنسية رقيقة لنهارات مشرقة وسهرات راقية.",
      en: "Delicate French compositions for bright days and refined evenings.",
    },
    image: "/images/collections/col-french.jpg",
    accent: "#B89A63",
    productIds: [
      "p05", // Taif Rose & Amber
      "p12", // Dawn Rose
      "p17", // Dubai Jasmine
      "p21", // April Gold
      "p22", // Men's Crown
      "p23", // Rose Shadow
    ],
  },
  {
    id: "gifting",
    slug: "gifting",
    name: { ar: "هدايا مميزة", en: "Distinctive Gifts" },
    description: {
      ar: "أطقم وتغليف فاخر يليق بأغلى المناسبات.",
      en: "Luxury sets and packaging worthy of the dearest occasions.",
    },
    image: "/images/collections/col-gifts.jpg",
    accent: "#27221F",
    productIds: [
      "p08", // Golden Gift Set
      "p05", // Taif Rose & Amber
      "p11", // Vanilla Coffee
      "p22", // Men's Crown
      "p24", // Fragrance Tale
      "p01", // Royal Oud
    ],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
