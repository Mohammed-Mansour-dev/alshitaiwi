import type { Banner } from "@/types";

/**
 * Demo banners for homepage editorial rows and menu promotions.
 * Imagery is placeholder photography, copy is demo content.
 */
export const BANNERS: Banner[] = [
  {
    id: "b-editorial-1",
    placement: "editorial-row",
    image: "/images/perfumes/perflection-compressed.webp",
    title: { ar: "فخامة الزجاجة", en: "The luxury of the bottle" },
    subtitle: { ar: "عطور مصممة لتُرى قبل أن تُشم", en: "Fragrances designed to be seen before they are smelled" },
    cta: { ar: "تسوّق الآن", en: "Shop now" },
    href: "/shop",
    accent: "#3A332D",
  },
  {
    id: "b-editorial-2",
    placement: "editorial-row",
    image: "/images/perfumes/signature-compressed.webp",
    title: { ar: "دفء العود والبخور", en: "Warmth of oud & bakhoor" },
    subtitle: { ar: "تراث يُشعل المجالس بمكانه", en: "Heritage that lights up the majlis" },
    cta: { ar: "استكشف العود", en: "Explore oud" },
    href: "/category/oud",
    accent: "#4A342A",
  },
  {
    id: "b-editorial-3",
    placement: "editorial-row",
    image: "/images/perfumes/vanillaWood-compressed.webp",
    title: { ar: "هدية تستحق المناسبة", en: "A gift worthy of the occasion" },
    subtitle: { ar: "تغليف فاخر وأطقم منتقاة", en: "Luxury packaging and curated sets" },
    cta: { ar: "تسوّق الهدايا", en: "Shop gifts" },
    href: "/category/gifts",
    accent: "#B89A63",
  },
  {
    id: "b-editorial-4",
    placement: "editorial-row",
    image: "/images/perfumes/zayed-compressed.webp",
    title: { ar: "حياة تعبق بالجمال", en: "A life scented with beauty" },
    subtitle: { ar: "أسلوب عطري يكمل يومك", en: "A fragrance lifestyle completing your day" },
    cta: { ar: "اكتشف المجموعات", en: "Discover collections" },
    href: "/collections",
    accent: "#81766C",
  },
  {
    id: "b-recent",
    placement: "home-section",
    image: "/images/banners/b-recent.jpg",
    accent: "#27221F",
  },
  {
    id: "b-mega",
    placement: "mega-menu",
    image: "/images/banners/b-mega.jpg",
    accent: "#4A342A",
  },
];

export function getBannersByPlacement(placement: Banner["placement"]): Banner[] {
  return BANNERS.filter((b) => b.placement === placement);
}
