import type { LocalizedText } from "./localization";
import type { Category } from "./category";

export interface MegaMenuColumn {
  id: string;
  title: LocalizedText;
  links: MegaMenuLink[];
}

export interface MegaMenuLink {
  label: LocalizedText;
  href: string;
  description?: LocalizedText;
}

export interface MegaMenuData {
  /** Top-level item this menu belongs to. */
  navItemId: string;
  columns: MegaMenuColumn[];
  promoImage: string;
  promoTitle: LocalizedText;
  promoSubtitle?: LocalizedText;
  promoHref: string;
  promoCta?: LocalizedText;
}

export interface CategoryNavItem {
  id: string;
  category?: Category;
  label: LocalizedText;
  href: string;
  hasMegaMenu: boolean;
}
