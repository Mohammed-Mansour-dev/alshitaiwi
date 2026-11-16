import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getAllCollections } from "@/lib/services/catalog.service";
import { CollectionsPage } from "@/components/products/collections-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.collections.title,
    description: dict.meta.collections.description,
    alternates: { canonical: `/${safe}/collections` },
  };
}

export default async function CollectionsRoute() {
  const collections = await getAllCollections();
  return <CollectionsPage collections={collections} />;
}
