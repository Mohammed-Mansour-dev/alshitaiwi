import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { getCategoryBySlug, getAllCategories } from "@/lib/services/catalog.service";
import { getAllProducts } from "@/lib/services/product.service";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopClient } from "@/components/products/shop-client";

export function generateStaticParams() {
  return getAllCategories().then((cats) =>
    cats.flatMap((c) => [{ locale: "ar", slug: c.slug }, { locale: "en", slug: c.slug }]),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: dict.notFound.title };
  return {
    title: `${category.name[safe]} | ${dict.brand.nameEn}`,
    description: category.description[safe],
    alternates: { canonical: `/${safe}/category/${slug}` },
    openGraph: { images: [category.image] },
  };
}

async function CategoryContent({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const products = await getAllProducts();
  const categoryId = category.isPseudo ? null : category.id;

  const categoryProducts = category.isPseudo
    ? products.filter((p) => p.isBestSeller)
    : products;

  return (
    <PageShell wide>
      {/* Banner */}
      <div
        className="relative -mx-4 mb-8 flex h-48 flex-col justify-end px-4 pb-6 sm:-mx-6 sm:px-6 lg:-mx-10 lg:h-60 lg:px-10"
        style={{
          backgroundImage: `radial-gradient(120% 100% at 50% 0%, ${category.accent ?? "#3A332D"}cc 0%, transparent 70%), url(${category.image})`,
          backgroundColor: "#3A332D",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 to-brown-900/20" aria-hidden />
        <div className="container-lux relative mx-auto w-full max-w-7xl">
          <Breadcrumbs
            items={[
              { label: dict.nav.home, href: "/" },
              { label: dict.category.breadcrumb, href: "/shop" },
              { label: category.name[safe] },
            ]}
          />
          <h1 className="heading-display mt-3 text-3xl text-sand-50 sm:text-4xl">
            {category.name[safe]}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-sand-100/80">{category.description[safe]}</p>
        </div>
      </div>

      {categoryId === null ? (
        <ShopClient
          products={categoryProducts}
          lockCategory
          title={category.name[safe]}
        />
      ) : (
        <ShopClient
          products={categoryProducts}
          initialCategoryIds={[categoryId]}
          lockCategory
          title={category.name[safe]}
        />
      )}
      {categoryProducts.length === 0 && (
        <p className="py-16 text-center text-sm text-muted-500">{dict.category.empty}</p>
      )}
    </PageShell>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-sand-50" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}