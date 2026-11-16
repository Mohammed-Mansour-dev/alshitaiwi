"use client";

import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { HorizontalCarousel } from "@/components/products/product-carousel";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/motion";
import Link from "next/link";

/**
 * SECTION 03 — SEASONAL OFFERS.
 * Horizontal product carousel with drag, buttons and RTL support.
 */
export function SeasonalOffers({ products }: { products: Product[] }) {
  const { dict, href } = useI18n();
  const s = dict.home.seasonalOffers;

  if (!products.length) return null;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="seasonal-offers-title">
      <div className="container-lux">
        <Reveal>
          <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
            <SectionHeading
              eyebrow={s.eyebrow}
              title={s.title}
              description={s.description}
              align="start"
              className="max-w-lg"
            />
            <Link href={href("/offers")} className="btn-ghost shrink-0 underline-offset-4 hover:underline">
              {s.cta}
            </Link>
          </div>
        </Reveal>

        <HorizontalCarousel ariaLabel={s.title}>
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[240px] shrink-0 snap-start sm:w-[280px] lg:w-[300px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
