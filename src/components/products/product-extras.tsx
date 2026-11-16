"use client";

import { useEffect } from "react";
import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useRecentlyViewedStore } from "@/store/recently-viewed";
import { getProductsBySlugs } from "@/lib/services/product-lookup";
import { ProductGrid } from "./product-grid";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Tracks the current product on mount, then renders the previously viewed
 * products (persisted in localStorage).
 */
export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const { dict } = useI18n();
  const slugs = useRecentlyViewedStore((s) => s.slugs);
  const track = useRecentlyViewedStore((s) => s.track);

  useEffect(() => {
    track(currentSlug);
  }, [currentSlug, track]);

  const others = slugs.filter((s) => s !== currentSlug).slice(0, 4);
  const products = getProductsBySlugs(others);

  if (!products.length) return null;

  return (
    <section className="py-16" aria-labelledby="recently-viewed">
      <SectionHeading title={dict.product.recentlyViewed} align="start" />
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </section>
  );
}

export function RelatedProducts({ products }: { products: Product[] }) {
  const { dict } = useI18n();
  if (!products.length) return null;

  return (
    <section className="py-16" aria-labelledby="related-products">
      <SectionHeading title={dict.product.related} align="start" />
      <div className="mt-8">
        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  );
}
