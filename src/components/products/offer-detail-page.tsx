"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product, Offer } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductGrid } from "@/components/products/product-grid";
import { SmartImage } from "@/components/ui/smart-image";
import { Reveal } from "@/components/animations/motion";
import { DemoBadge, DemoNote } from "@/components/ui/demo-note";
import { EmptyState } from "@/components/ui/empty-state";

/** Single offer landing: banner + the products included in the promotion. */
export function OfferDetailPage({
  offer,
  products,
}: {
  offer: Offer;
  products: Product[];
}) {
  const { dict, text } = useI18n();

  return (
    <PageShell wide>
      <Breadcrumbs
        items={[
          { label: dict.nav.home, href: "/" },
          { label: dict.nav.offers, href: "/offers" },
          { label: text(offer.title) },
        ]}
      />

      {/* Hero banner */}
      <Reveal className="mt-8">
        <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-brown-900 py-16 text-center lg:min-h-[340px]">
          <SmartImage
            src={offer.image ?? ""}
            alt={text(offer.title)}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
            accent={offer.accent}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900/85 via-brown-900/40 to-brown-900/30" aria-hidden />
          <div className="relative">
            <span className="inline-block bg-gold-400 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brown-900">
              {text(offer.badge)}
            </span>
            <h1 className="heading-display mt-4 text-3xl text-sand-50 sm:text-4xl">
              {text(offer.title)}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-sand-100/80">
              {text(offer.description)}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <DemoBadge label={dict.common.demoBadge} />
        <Link
          href="/offers"
          className="inline-flex items-center gap-1.5 text-xs text-muted-500 transition-colors hover:text-gold-500"
        >
          {dict.collection.backToCollections}
          <ArrowRight className="size-3 rtl:rotate-180" />
        </Link>
      </div>

      <section className="mt-10" aria-label={text(offer.title)}>
        <h2 className="heading-display mb-8 text-2xl text-brown-900">
          {dict.home.seasonalOffers.title}
        </h2>
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <EmptyState
            title={dict.shop.empty}
            description={dict.shop.emptyDescription}
            ctaLabel={dict.cart.continueShopping}
            ctaHref="/shop"
          />
        )}
      </section>

      <DemoNote message={dict.common.demoNote} className="mt-10 justify-center" />
    </PageShell>
  );
}
