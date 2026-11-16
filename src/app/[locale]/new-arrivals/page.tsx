import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getNewArrivals } from "@/lib/services/product.service";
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
    title: dict.meta.newArrivals.title,
    description: dict.meta.newArrivals.description,
    alternates: { canonical: `/${safe}/new-arrivals` },
  };
}

export default async function NewArrivalsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const products = await getNewArrivals(24);
  const s = dict.home.recentArrivals;

  return (
    <ListingPage
      products={products}
      title={dict.nav.newArrivals}
      description={s.description}
      eyebrow={s.eyebrow}
    />
  );
}
