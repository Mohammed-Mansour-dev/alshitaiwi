import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import {
  getOnSaleProducts,
  getBestSellers,
} from "@/lib/services/product.service";
import { getAllCategories } from "@/lib/services/catalog.service";
import { getBannersByPlacement } from "@/lib/data/banners";
import { BRANCHES } from "@/lib/data/branches";
import { BRANDS } from "@/lib/data/brands";
import { StorefrontHome } from "@/components/home/storefront-home";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    alternates: { canonical: `/${safe}` },
  };
}

export default async function HomePage() {
  // Data is loaded through the service layer (mock repositories today,
  // WooCommerce tomorrow) — never directly from raw arrays in the UI.
  const [saleProducts, bestSellers, categories] = await Promise.all([
    getOnSaleProducts(8),
    getBestSellers(8),
    getAllCategories(),
  ]);

  const categoriesForGrid = categories.filter((c) => !c.isPseudo);

  return (
    <StorefrontHome
      products={saleProducts.length ? saleProducts : bestSellers}
      categories={categoriesForGrid}
      banners={getBannersByPlacement("editorial-row")}
      branches={BRANCHES}
      brands={BRANDS}
    />
  );
}
