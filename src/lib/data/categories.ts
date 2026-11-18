import type { Category } from "@/types";

/**
 * PLACEHOLDER categories until the business confirms its official
 * classifications. "best-sellers" is a pseudo category driven by product
 * flags rather than a real classification.
 */
export const CATEGORIES: Category[] = [
  {
    id: "men",
    slug: "men",
    name: { ar: "عطور رجالية", en: "Men's Fragrances" },
    description: {
      ar: "توقيعات قوية ورجالية — من الخشبي الفاخر إلى الشرقي العميق.",
      en: "Strong masculine signatures — from luxurious woods to deep orientals.",
    },
    image: "/images/categories/men.webp",
    accent: "#3A332D",
    sortOrder: 1,
  },
  {
    id: "women",
    slug: "women",
    name: { ar: "عطور نسائية", en: "Women's Fragrances" },
    description: {
      ar: "أنوثة ناعمة وحضور ساحر — ورود، فانيليا، ومسك فاخر.",
      en: "Soft femininity and a captivating presence — roses, vanilla, and fine musk.",
    },
    image: "/images/categories/c-women.webp",
    accent: "#B89A63",
    sortOrder: 2,
  },
  {
    id: "unisex",
    slug: "unisex",
    name: { ar: "عطور للجنسين", en: "Unisex Fragrances" },
    description: {
      ar: "عطور تشاركية تليق بجميع الأذواق واللحظات.",
      en: "Shared fragrances that suit every taste and moment.",
    },
    image: "/images/categories/c-unix.webp",
    accent: "#D6C3AA",
    sortOrder: 3,
  },
  {
    id: "oriental",
    slug: "oriental",
    name: { ar: "عطور شرقية", en: "Oriental Fragrances" },
    description: {
      ar: "دفء الشرق — عنبر، مسك، زعفران وبهارات.",
      en: "The warmth of the East — amber, musk, saffron and spices.",
    },
    image: "/images/categories/c-sharq.webp",
    accent: "#8A6D3B",
    sortOrder: 4,
  },
  {
    id: "french",
    slug: "french",
    name: { ar: "عطور فرنسية", en: "French Fragrances" },
    description: {
      ar: "رهافة التركيبات الفرنسية بروح عصرية.",
      en: "The refinement of French compositions with a modern soul.",
    },
    image: "/images/categories/c-france.webp",
    accent: "#EEE5DA",
    sortOrder: 5,
  },
  {
    id: "oud",
    slug: "oud",
    name: { ar: "عود وبخور", en: "Oud & Bakhoor" },
    description: {
      ar: "دهن العود والبخور المعتق — قلب التراث العطري.",
      en: "Oud oil and aged bakhoor — the heart of fragrance heritage.",
    },
    image: "/images/categories/c-aoudandbakhour.webp",
    accent: "#4A342A",
    sortOrder: 6,
  },
  {
    id: "gifts",
    slug: "gifts",
    name: { ar: "أطقم وهدايا", en: "Gift Sets" },
    description: {
      ar: "أطقم وهدايا مغلفة بإتقان لأجمل المناسبات.",
      en: "Beautifully packaged sets and gifts for the finest occasions.",
    },
    image: "/images/categories/c-gifts.webp",
    accent: "#B89A63",
    sortOrder: 7,
  },
  {
    id: "best-sellers",
    slug: "best-sellers",
    name: { ar: "الأكثر مبيعاً", en: "Best Sellers" },
    description: {
      ar: "العطور التي تتصدر قوائم الأكثر طلباً.",
      en: "The fragrances leading our best-seller lists.",
    },
    image: "/images/categories/c-best.jpg",
    accent: "#27221F",
    isPseudo: true,
    sortOrder: 8,
  },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
