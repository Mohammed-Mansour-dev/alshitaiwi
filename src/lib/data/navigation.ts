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

export const MEGA_MENUS: MegaMenuData[] = CATEGORY_NAV.map((navItem) => ({
  navItemId: navItem.id,
  columns: [
    {
      id: "quick-cats",
      title: { ar: "تسوّق حسب القسم", en: "Shop by category" },
      links: CATEGORIES.slice(0, 5).map((c) => ({
        label: c.name,
        href: `/category/${c.slug}`,
        description: c.description,
      })),
    },
    {
      id: "collections",
      title: { ar: "مجموعات مميزة", en: "Featured collections" },
      links: COLLECTIONS.map((col) => ({
        label: col.name,
        href: `/collections/${col.slug}`,
        description: col.description,
      })),
    },
    {
      id: "quick-links",
      title: { ar: "روابط سريعة", en: "Quick links" },
      links: [
        { label: { ar: "وصل حديثاً", en: "New arrivals" }, href: "/new-arrivals" },
        { label: { ar: "الأكثر مبيعاً", en: "Best sellers" }, href: "/best-sellers" },
        { label: { ar: "العروض", en: "Offers" }, href: "/offers" },
        { label: { ar: "جميع العطور", en: "All fragrances" }, href: "/shop" },
      ],
    },
  ],
  promoImage: "/images/banners/b-mega.jpg",
  promoTitle: { ar: "مجموعة العود الملكي", en: "Royal Oud Collection" },
  promoSubtitle: {
    ar: "دفء العود الشرقي في تركيبة فاخرة",
    en: "Warm oriental oud in an elegant composition",
  },
  promoHref: "/collections/royal-oud",
  promoCta: { ar: "اكتشف المجموعة", en: "Discover the collection" },
}));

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
