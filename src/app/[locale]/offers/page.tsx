import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { OFFERS } from "@/lib/data/offers";
import { getOnSaleProducts } from "@/lib/services/product.service";
import { OffersPage } from "@/components/products/offers-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.offers.title,
    description: dict.meta.offers.description,
    alternates: { canonical: `/${safe}/offers` },
  };
}

export default async function OffersRoute() {
  const products = await getOnSaleProducts(24);
  return <OffersPage offers={OFFERS} products={products} />;
}
