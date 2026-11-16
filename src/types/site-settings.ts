import type { LocalizedText } from "./localization";
import type { CurrencyCode } from "./currency";

export interface SiteSettings {
  brand: {
    nameAr: string;
    nameEn: string;
    tagline: LocalizedText;
    shortDescription: LocalizedText;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  /** Placeholder contact channels until the business confirms real ones. */
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    isPlaceholder: true;
  };
  store: {
    defaultCurrency: CurrencyCode;
    enabledCurrencies: CurrencyCode[];
    defaultLocale: "ar" | "en";
    enabledLocales: Array<"ar" | "en">;
  };
}

export interface NavLink {
  label: LocalizedText;
  href: string;
  description?: LocalizedText;
}

export interface FooterSection {
  id: string;
  title: LocalizedText;
  links: NavLink[];
}
