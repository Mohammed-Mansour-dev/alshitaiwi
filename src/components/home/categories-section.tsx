"use client";

import Link from "next/link";
import type { Category } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { StaggerGroup, Reveal } from "@/components/animations/motion";

/**
 * SECTION 05 — SHOP BY CATEGORY.
 * Category discovery cards (placeholder categories until confirmed).
 */
export function CategoriesSection({ categories }: { categories: Category[] }) {
  const { dict, text, href } = useI18n();
  const s = dict.home.shopByCategory;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="categories-title">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            eyebrow={s.eyebrow}
            title={s.title}
            description={s.description}
          />
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={href(`/category/${category.slug}`)}
              className="group relative block aspect-[4/5] overflow-hidden bg-brown-900"
              data-reveal
            >
              <SmartImage
                src={category.image}
                alt={text(category.name)}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover opacity-85 transition-all duration-700 ease-[var(--ease-lux)] group-hover:scale-105 group-hover:opacity-95"
                accent={category.accent}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/85 via-brown-900/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-start">
                <h3 className="heading-display text-lg text-sand-50 sm:text-xl">
                  {text(category.name)}
                </h3>
                <span className="mt-1 block text-[11px] uppercase tracking-widest text-gold-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {text(category.description).slice(0, 44)}…
                </span>
              </div>
            </Link>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
