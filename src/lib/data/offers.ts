import type { Offer } from "@/types";

/** Demo promotional offers — all details are demonstration content. */
export const OFFERS: Offer[] = [
  {
    id: "o1",
    slug: "oud-week",
    title: { ar: "أسبوع العود", en: "Oud Week" },
    description: {
      ar: "خصومات تصل إلى 15% على مجموعة مختارة من العود والبخور.",
      en: "Up to 15% off a selected oud & bakhoor collection.",
    },
    badge: { ar: "حتى 15%", en: "Up to 15%" },
    productIds: ["p01", "p06", "p07", "p15"],
    endDate: "2026-12-31",
    image: "/images/banners/b-editorial-2.jpg",
    accent: "#4A342A",
  },
  {
    id: "o2",
    slug: "gift-sets",
    title: { ar: "عروض الهدايا", en: "Gift Offers" },
    description: {
      ar: "أطقم هدايا فاخرة بأسعار خاصة لفترة محدودة.",
      en: "Luxury gift sets at special prices for a limited time.",
    },
    badge: { ar: "عرض خاص", en: "Special" },
    productIds: ["p08", "p11", "p19", "p24"],
    endDate: "2026-12-31",
    image: "/images/banners/b-editorial-3.jpg",
    accent: "#B89A63",
  },
  {
    id: "o3",
    slug: "french-selection",
    title: { ar: "الاختيار الفرنسي", en: "The French Selection" },
    description: {
      ar: "تركيبات فرنسية منتقاة بخصومات تصل إلى 13%.",
      en: "Curated French compositions with up to 13% off.",
    },
    badge: { ar: "حتى 13%", en: "Up to 13%" },
    productIds: ["p05", "p12", "p17", "p21", "p23"],
    endDate: "2026-12-31",
    image: "/images/collections/col-french.jpg",
    accent: "#8A6D3B",
  },
  {
    id: "o4",
    slug: "unisex-drops",
    title: { ar: "عطور للجنسين", en: "Unisex Drops" },
    description: {
      ar: "عطور تشاركية بأسعار مميزة — لكل الأذواق.",
      en: "Shared fragrances at special prices — for every taste.",
    },
    badge: { ar: "مختارة", en: "Selected" },
    productIds: ["p02", "p10", "p13", "p14", "p19"],
    endDate: "2026-12-31",
    image: "/images/banners/b-editorial-4.jpg",
    accent: "#81766C",
  },
  {
    id: "o5",
    slug: "new-season",
    title: { ar: "إصدارات الموسم", en: "Season Releases" },
    description: {
      ar: "أحدث الإصدارات متوفرة الآن — الكميات محدودة.",
      en: "The latest releases available now — limited quantities.",
    },
    badge: { ar: "جديد", en: "New" },
    productIds: ["p12", "p16", "p20", "p23", "p24", "p25"],
    endDate: "2026-12-31",
    image: "/images/banners/b-recent.jpg",
    accent: "#27221F",
  },
];
