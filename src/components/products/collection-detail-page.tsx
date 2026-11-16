"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection, Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductGrid } from "@/components/products/product-grid";
import { SmartImage } from "@/components/ui/smart-image";
import { Reveal } from "@/components/animations/motion";
import { EmptyState } from "@/components/ui/empty-state";

/** COLLECTION DETAIL — hero banner + the products of the collection. */
export function CollectionDetailPage({
  collection,
  products,
}: {
  collection: Collection;
  products: Product[];
}) {
  const { dict, text } = useI18n();

  return (
    <PageShell wide>
      <Breadcrumbs
        items={[
          { label: dict.nav.home, href: "/" },
          { label: dict.collection.title, href: "/collections" },
          { label: text(collection.name) },
        ]}
      />

      {/* Banner */}
      <Reveal className="mt-8">
        <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-brown-900 py-16 text-center lg:min-h-[360px]">
          <SmartImage
            src={collection.image}
            alt={text(collection.name)}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
            accent={collection.accent}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900/85 via-brown-900/40 to-brown-900/25" aria-hidden />
          <div className="relative">
            <p className="eyebrow !text-gold-400">{dict.home.featuredCollections.eyebrow}</p>
            <h1 className="heading-display mt-4 text-3xl text-sand-50 sm:text-4xl lg:text-5xl">
              {text(collection.name)}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-sand-100/80">
              {text(collection.description)}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 flex justify-end">
        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 text-xs text-muted-500 transition-colors hover:text-gold-500"
        >
          {dict.collection.backToCollections}
          <ArrowRight className="size-3 rtl:rotate-180" />
        </Link>
      </div>

      <section className="mt-8" aria-label={text(collection.name)}>
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <EmptyState
            title={dict.collection.empty}
            description={dict.shop.emptyDescription}
            ctaLabel={dict.cart.continueShopping}
            ctaHref="/shop"
          />
        )}
      </section>
    </PageShell>
  );
}
