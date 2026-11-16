"use client";

import Link from "next/link";
import type { Product, Offer } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductCard } from "@/components/products/product-card";
import { SmartImage } from "@/components/ui/smart-image";
import { Reveal, StaggerGroup } from "@/components/animations/motion";
import { DemoBadge } from "@/components/ui/demo-note";
import { EmptyState } from "@/components/ui/empty-state";

/** OFFERS PAGE — promotional blocks + discounted products. */
export function OffersPage({ offers, products }: { offers: Offer[]; products: Product[] }) {
  const { dict, text, href } = useI18n();

  return (
    <PageShell wide>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.nav.offers }]} />
      <header className="mt-10 text-center">
        <Reveal>
          <p className="eyebrow">{dict.home.seasonalOffers.eyebrow}</p>
          <h1 className="heading-display mt-3 text-3xl text-brown-900 sm:text-4xl">
            {dict.nav.offers}
          </h1>
          <div className="mt-4 flex justify-center">
            <DemoBadge label={dict.common.demoBadge} />
          </div>
        </Reveal>
      </header>

      {/* Offer banners */}
      <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {offers.map((offer) => {
          return (
            <Link
              key={offer.id}
              href={href(`/offers/${offer.slug}`)}
              data-reveal
              className="group relative block aspect-[16/9] overflow-hidden bg-brown-900"
            >
              <SmartImage
                src={offer.image ?? ""}
                alt={text(offer.title)}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-75 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
                accent={offer.accent}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block bg-gold-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brown-900">
                  {text(offer.badge)}
                </span>
                <h2 className="heading-display mt-2 text-xl text-sand-50">{text(offer.title)}</h2>
                <p className="mt-1 line-clamp-1 text-xs text-sand-100/75">{text(offer.description)}</p>
              </div>
            </Link>
          );
        })}
      </StaggerGroup>

      {/* Discounted products */}
      <section className="mt-16" aria-label={dict.home.seasonalOffers.title}>
        <h2 className="heading-display mb-8 text-2xl text-brown-900">
          {dict.home.seasonalOffers.title}
        </h2>
        {products.length ? (
          <StaggerGroup className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerGroup>
        ) : (
          <EmptyState
            title={dict.shop.empty}
            description={dict.shop.emptyDescription}
            ctaLabel={dict.cart.continueShopping}
            ctaHref="/shop"
          />
        )}
      </section>
    </PageShell>
  );
}
