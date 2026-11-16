import type { SiteSettings } from "@/types";

/**
 * Central site settings.
 *
 * Contact details are PLACEHOLDERS until the business provides verified
 * information (see README — "Information required from the business").
 */
export const SITE_SETTINGS: SiteSettings = {
  brand: {
    nameAr: "الشيتيوي للعطور",
    nameEn: "AL-SHITAIWI PERFUMES",
    tagline: { ar: "عطر يعبّر عنك", en: "A fragrance that speaks for you" },
    shortDescription: {
      ar: "وجهة يمنية للعطور الفاخرة — شرقية، فرنسية، عود وهدايا منتقاة بعناية.",
      en: "A Yemeni destination for luxury fragrances — oriental, French, oud and curated gifts.",
    },
  },
  social: {
    instagram: "https://www.instagram.com/alshitaiwiperfumes",
    facebook: "https://www.facebook.com/alshitaiwiperfumes",
  },
  contact: {
    phone: "+967 7XX XXX XXX",
    whatsapp: "+9677XXXXXXXX",
    email: "info@alshitaiwiperfumes.com",
    isPlaceholder: true,
  },
  store: {
    defaultCurrency: "YER",
    enabledCurrencies: ["YER", "SAR", "USD"],
    defaultLocale: "ar",
    enabledLocales: ["ar", "en"],
  },
};

/** Verified public links (real, from the brand's official accounts). */
export const VERIFIED_SOCIAL_LINKS = SITE_SETTINGS.social;
