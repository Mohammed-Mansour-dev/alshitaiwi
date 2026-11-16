import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { OFFERS } from "@/lib/data/offers";
import { getProductsByIds } from "@/lib/services/product.service";
import { OfferDetailPage } from "@/components/products/offer-detail-page";

export function generateStaticParams() {
  return OFFERS.flatMap((o) => [
    { locale: "ar", slug: o.slug },
    { locale: "en", slug: o.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const offer = OFFERS.find((o) => o.slug === slug);
  if (!offer) return { title: dict.notFound.title };
  return {
    title: `${offer.title[safe]} | ${dict.brand.nameEn}`,
    description: offer.description[safe],
    alternates: { canonical: `/${safe}/offers/${slug}` },
  };
}

export default async function OfferRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const offer = OFFERS.find((o) => o.slug === slug);
  if (!offer) notFound();

  const products = await getProductsByIds(offer.productIds);
  return <OfferDetailPage offer={offer} products={products} />;
}
