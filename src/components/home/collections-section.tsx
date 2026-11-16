"use client";

import Link from "next/link";
import type { Collection } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { Reveal } from "@/components/animations/motion";
import { cn } from "@/lib/utils/format";

/**
 * SECTION 06 — FEATURED COLLECTIONS.
 * Editorial two-column feature layout (alternating rows), not a plain grid.
 */
export function CollectionsSection({ collections }: { collections: Collection[] }) {
  const { text, href, dict } = useI18n();
  const s = dict.home.featuredCollections;

  if (!collections.length) return null;

  return (
    <section className="bg-sand-50 py-16 lg:py-24" aria-labelledby="collections-title">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            eyebrow={s.eyebrow}
            title={s.title}
            description={s.description}
          />
        </Reveal>

        <div className="mt-12 space-y-6 lg:space-y-8">
          {collections.map((collection, i) => {
            return (
              <Reveal key={collection.id} y={24}>
                <Link
                  href={href(`/collections/${collection.slug}`)}
                  className="group grid grid-cols-1 overflow-hidden border border-line bg-sand-100 lg:grid-cols-2"
                >
                  <div
                    className={cn(
                      "img-zoom-wrap relative h-64 lg:h-96",
                      i % 2 === 1 && "lg:order-2",
                    )}
                  >
                    <SmartImage
                      src={collection.image}
                      alt={text(collection.name)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      accent={collection.accent}
                    />
                  </div>
                  <div
                    className={cn(
                      "flex flex-col items-start justify-center gap-4 px-6 py-10 sm:px-12",
                      i % 2 === 1 && "lg:order-1",
                    )}
                  >
                    <span className="eyebrow">{dict.home.featuredCollections.eyebrow}</span>
                    <h3 className="heading-display text-2xl text-brown-900 sm:text-3xl">
                      {text(collection.name)}
                    </h3>
                    <p className="max-w-md text-sm leading-7 text-muted-500">
                      {text(collection.description)}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-brown-900 transition-colors group-hover:text-gold-500">
                      <span className="border-b border-brown-900/30 pb-1">{s.cta}</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
