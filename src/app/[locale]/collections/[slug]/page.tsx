import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { COLLECTIONS } from "@/lib/data/collections";
import { getCollectionBySlug } from "@/lib/services/catalog.service";
import { getProductsByIds } from "@/lib/services/product.service";
import { CollectionDetailPage } from "@/components/products/collection-detail-page";

export function generateStaticParams() {
  return COLLECTIONS.flatMap((c) => [
    { locale: "ar", slug: c.slug },
    { locale: "en", slug: c.slug },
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
  const collection = await getCollectionBySlug(slug);
  if (!collection) return { title: dict.notFound.title };
  return {
    title: `${collection.name[safe]} | ${dict.brand.nameEn}`,
    description: collection.description[safe],
    alternates: { canonical: `/${safe}/collections/${slug}` },
    openGraph: { images: [collection.image] },
  };
}

export default async function CollectionRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = await getProductsByIds(collection.productIds);
  return <CollectionDetailPage collection={collection} products={products} />;
}
