"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { Reveal } from "@/components/animations/motion";

/** SECTION 07 — BEST SELLERS. Reusable product grid. */
export function BestSellersSection({ products }: { products: Product[] }) {
  const { dict, href } = useI18n();
  const s = dict.home.bestSellers;

  if (!products.length) return null;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="best-sellers-title">
      <div className="container-lux">
        <Reveal>
          <div className="mb-12 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
            <SectionHeading eyebrow={s.eyebrow} title={s.title} description={s.description} align="start" className="max-w-lg" />
            <Link href={href("/best-sellers")} className="btn-ghost shrink-0 underline-offset-4 hover:underline">
              {dict.common.viewAll}
            </Link>
          </div>
        </Reveal>
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
