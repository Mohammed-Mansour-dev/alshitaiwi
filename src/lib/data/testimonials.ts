import type { Testimonial } from "@/types";

/** DEMO TESTIMONIALS — never presented as real customer reviews. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: { ar: "أحمد ح.", en: "Ahmed H." },
    location: { ar: "صنعاء", en: "Sana'a" },
    rating: 5,
    comment: {
      ar: "تجربة شراء مريحة والتغليف فخم جداً — العطر وصل بسرعة وبحالة ممتازة.",
      en: "A smooth shopping experience and very luxurious packaging — the fragrance arrived quickly in perfect condition.",
    },
    isDemo: true,
  },
  {
    id: "t2",
    author: { ar: "ريم س.", en: "Reem S." },
    location: { ar: "عدن", en: "Aden" },
    rating: 5,
    comment: {
      ar: "مجموعة العود الملكي أصبحت عطري اليومي، الثبات ممتاز.",
      en: "The Royal Oud Collection became my daily fragrance, excellent longevity.",
    },
    isDemo: true,
  },
  {
    id: "t3",
    author: { ar: "محمد ع.", en: "Mohammed A." },
    location: { ar: "تعز", en: "Taiz" },
    rating: 4,
    comment: {
      ar: "أسعار منافسة وتشكيلة شرقية واسعة. أتمنى إضافة المزيد من العطور الفرنسية.",
      en: "Competitive prices and a wide oriental range. Looking forward to more French fragrances.",
    },
    isDemo: true,
  },
  {
    id: "t4",
    author: { ar: "خالد ن.", en: "Khalid N." },
    location: { ar: "الحديدة", en: "Al-Hudayda" },
    rating: 5,
    comment: {
      ar: "طلبت طقم الهدايا لوالدتي وأعجبها كثيراً — التغليف يليق بالمناسبة.",
      en: "I ordered the gift set for my mother and she loved it — the packaging suits the occasion.",
    },
    isDemo: true,
  },
  {
    id: "t5",
    author: { ar: "أمل ف.", en: "Amal F." },
    location: { ar: "صنعاء", en: "Sana'a" },
    rating: 4,
    comment: {
      ar: "خدمة العملاء متعاونة وساعدوني في اختيار العطر المناسب.",
      en: "Customer service was helpful and assisted me in choosing the right fragrance.",
    },
    isDemo: true,
  },
  {
    id: "t6",
    author: { ar: "فهد ق.", en: "Fahd Q." },
    location: { ar: "عدن", en: "Aden" },
    rating: 5,
    comment: {
      ar: "أفضل ما في الشيتيوي أنك تحس أن كل عطر مختار بعناية وليس مكدساً.",
      en: "The best thing about Al-Shitaiwi is that every fragrance feels carefully chosen, not just stacked.",
    },
    isDemo: true,
  },
];
