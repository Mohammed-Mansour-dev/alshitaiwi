"use client";

import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductGrid } from "@/components/products/product-grid";
import { Reveal } from "@/components/animations/motion";
import { EmptyState } from "@/components/ui/empty-state";

/** Shared listing page used by /new-arrivals, /best-sellers and /offers. */
export function ListingPage({
  products,
  title,
  description,
  eyebrow,
}: {
  products: Product[];
  title: string;
  description: string;
  eyebrow: string;
}) {
  const { dict } = useI18n();

  return (
    <PageShell wide>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: title }]} />
      <header className="mt-10 text-center">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading-display mt-3 text-3xl text-brown-900 sm:text-4xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-500">{description}</p>
        </Reveal>
      </header>

      <div className="mt-12">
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
      </div>
    </PageShell>
  );
}
