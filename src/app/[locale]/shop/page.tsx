import type { Metadata } from "next";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getAllProducts } from "@/lib/services/product.service";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopClient } from "@/components/products/shop-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    title: dict.meta.shop.title,
    description: dict.meta.shop.description,
    alternates: { canonical: `/${safe}/shop` },
  };
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const products = await getAllProducts();

  return (
    <PageShell wide>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.shop.title }]} />
      <header className="mb-10 mt-6">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">
          {dict.shop.title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-500">
          {dict.shop.description}
        </p>
      </header>
      <ShopClient products={products} title={dict.shop.title} />
    </PageShell>
  );
}
