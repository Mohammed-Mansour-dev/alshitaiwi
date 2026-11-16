import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getBestSellers } from "@/lib/services/product.service";
import { ListingPage } from "@/components/products/listing-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.bestSellers.title,
    description: dict.meta.bestSellers.description,
    alternates: { canonical: `/${safe}/best-sellers` },
  };
}

export default async function BestSellersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const products = await getBestSellers(24);
  const s = dict.home.bestSellers;

  return (
    <ListingPage
      products={products}
      title={dict.nav.bestSellers}
      description={s.description}
      eyebrow={s.eyebrow}
    />
  );
}
