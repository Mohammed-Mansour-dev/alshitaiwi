import type { MetadataRoute } from "next";
import { LOCALES } from "@/types";
import { PRODUCTS } from "@/lib/data/products";
import { CATEGORIES } from "@/lib/data/categories";
import { COLLECTIONS } from "@/lib/data/collections";
import { BRANCHES } from "@/lib/data/branches";
import { OFFERS } from "@/lib/data/offers";
import { SITE_SETTINGS } from "@/lib/data/site-settings";

/**
 * Sitemap over the demo catalogue. When WooCommerce takes over the data
 * layer, this can be regenerated from the live product/term endpoints.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://alshitaiwiperfumes.com";
  const lastModified = new Date();

  const staticPaths = [
    "",
    "/shop",
    "/offers",
    "/collections",
    "/new-arrivals",
    "/best-sellers",
    "/about",
    "/contact",
    "/branches",
    "/faq",
    "/cart",
    "/wishlist",
    "/shipping-policy",
    "/return-policy",
    "/privacy-policy",
    "/terms",
  ];

  const dynamicPaths = [
    ...PRODUCTS.map((p) => `/product/${p.slug}`),
    ...CATEGORIES.map((c) => `/category/${c.slug}`),
    ...COLLECTIONS.map((c) => `/collections/${c.slug}`),
    ...BRANCHES.map((b) => `/branches/${b.slug}`),
    ...OFFERS.map((o) => `/offers/${o.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified,
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((l) => [l, `${base}/${l}${path}`]),
          ),
        },
      });
    }
    for (const path of dynamicPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  void SITE_SETTINGS; // kept for future per-locale priority tuning

  return entries;
}
