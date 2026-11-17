import type { CategoryNavItem, FooterSection, MegaMenuData, NavLink } from "@/types";
import { CATEGORIES } from "./categories";
import { COLLECTIONS } from "./collections";

/**
 * Navigation model. The category bar + mega menu are driven by this data so
 * WooCommerce can later supply the same structure.
 */

export const MAIN_NAV: NavLink[] = [
  { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
  { label: { ar: "المتجر", en: "Shop" }, href: "/shop" },
  { label: { ar: "العروض", en: "Offers" }, href: "/offers" },
  { label: { ar: "المجموعات", en: "Collections" }, href: "/collections" },
  { label: { ar: "الفروع", en: "Branches" }, href: "/branches" },
  { label: { ar: "من نحن", en: "About" }, href: "/about" },
  { label: { ar: "اتصل بنا", en: "Contact" }, href: "/contact" },
];

export const CATEGORY_NAV: CategoryNavItem[] = CATEGORIES.filter(
  (c) => !c.isPseudo,
).map((category) => ({
  id: category.id,
  category,
  label: category.name,
  href: `/category/${category.slug}`,
  hasMegaMenu: true,
}));

const CATEGORY_MENU_DETAILS: Record<string, { related: string[]; collection: string }> = {
  men: { related: ["oud", "oriental"], collection: "royal-oud" },
  women: { related: ["french", "gifts"], collection: "french-elegance" },
  unisex: { related: ["oriental", "french"], collection: "oriental-heritage" },
  oriental: { related: ["oud", "unisex"], collection: "oriental-heritage" },
  french: { related: ["women", "gifts"], collection: "french-elegance" },
  oud: { related: ["oriental", "men"], collection: "royal-oud" },
  gifts: { related: ["women", "men"], collection: "gifting" },
};

export const MEGA_MENUS: MegaMenuData[] = CATEGORY_NAV.map((navItem) => {
  const category = navItem.category ?? CATEGORIES.find((item) => item.id === navItem.id)!;
  const details = CATEGORY_MENU_DETAILS[category.id] ?? { related: [], collection: "royal-oud" };
  const relatedCategories = details.related
    .map((id) => CATEGORIES.find((item) => item.id === id))
    .filter((item): item is (typeof CATEGORIES)[number] => Boolean(item));
  const collection = COLLECTIONS.find((item) => item.slug === details.collection) ?? COLLECTIONS[0];

  return {
    navItemId: navItem.id,
    columns: [
      {
        id: `${category.id}-categories`,
        title: { ar: `تسوّق ${category.name.ar}`, en: `Shop ${category.name.en}` },
        links: [
          { label: category.name, href: navItem.href, description: category.description },
          ...relatedCategories.map((item) => ({ label: item.name, href: `/category/${item.slug}`, description: item.description })),
        ],
      },
      {
        id: `${category.id}-discover`,
        title: { ar: "اكتشف المزيد", en: "Discover more" },
        links: [
          { label: collection.name, href: `/collections/${collection.slug}`, description: collection.description },
          { label: { ar: "وصل حديثاً", en: "New arrivals" }, href: "/new-arrivals" },
          { label: { ar: "الأكثر مبيعاً", en: "Best sellers" }, href: "/best-sellers" },
          { label: { ar: "العروض", en: "Offers" }, href: "/offers" },
        ],
      },
    ],
    promoImage: category.image,
    promoTitle: category.name,
    promoSubtitle: category.description,
    promoHref: navItem.href,
    promoCta: { ar: "تسوّق الآن", en: `Shop ${category.name.en}` },
  };
});

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    id: "quick",
    title: { ar: "روابط سريعة", en: "Quick links" },
    links: [
      { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
      { label: { ar: "المتجر", en: "Shop" }, href: "/shop" },
      { label: { ar: "العروض", en: "Offers" }, href: "/offers" },
      { label: { ar: "وصل حديثاً", en: "New arrivals" }, href: "/new-arrivals" },
      { label: { ar: "الأكثر مبيعاً", en: "Best sellers" }, href: "/best-sellers" },
      { label: { ar: "من نحن", en: "About us" }, href: "/about" },
      { label: { ar: "اتصل بنا", en: "Contact us" }, href: "/contact" },
    ],
  },
  {
    id: "categories",
    title: { ar: "الأقسام", en: "Categories" },
    links: CATEGORIES.map((c) => ({
      label: c.name,
      href: `/category/${c.slug}`,
    })),
  },
  {
    id: "service",
    title: { ar: "خدمة العملاء", en: "Customer service" },
    links: [
      { label: { ar: "الأسئلة الشائعة", en: "FAQ" }, href: "/faq" },
      { label: { ar: "الفروع", en: "Branches" }, href: "/branches" },
      { label: { ar: "حسابي", en: "My account" }, href: "/account" },
      { label: { ar: "المفضلة", en: "Wishlist" }, href: "/wishlist" },
      { label: { ar: "سلة التسوق", en: "Cart" }, href: "/cart" },
    ],
  },
  {
    id: "legal",
    title: { ar: "السياسات", en: "Policies" },
    links: [
      { label: { ar: "سياسة الخصوصية", en: "Privacy policy" }, href: "/privacy-policy" },
      { label: { ar: "الشروط والأحكام", en: "Terms & conditions" }, href: "/terms" },
      { label: { ar: "سياسة الشحن", en: "Shipping policy" }, href: "/shipping-policy" },
      { label: { ar: "سياسة الإرجاع", en: "Return policy" }, href: "/return-policy" },
    ],
  },
];
