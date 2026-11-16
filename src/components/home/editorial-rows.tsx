"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Banner } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils/format";

/**
 * SECTION 04 — FULL-WIDTH EDITORIAL IMAGE ROWS.
 * Four visual-storytelling rows separated by subtle borders. Alternate
 * image/text composition keeps the rhythm editorial rather than templated.
 */
export function EditorialRows({ banners }: { banners: Banner[] }) {
  const { text, href } = useI18n();

  if (!banners.length) return null;

  return (
    <section aria-label="editorial" className="divide-y divide-line border-y border-line">
      {banners.map((banner, i) => {
        const alternate = i % 2 === 1;
        return (
          <div
            key={banner.id}
            className={cn("group grid grid-cols-1 lg:grid-cols-2", alternate && "lg:[direction:ltr]")}
          >
            {/* Image */}
            <div className={cn("img-zoom-wrap relative h-72 lg:h-[420px]", alternate && "lg:order-2")}>
              <SmartImage
                src={banner.image}
                alt={text(banner.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                accent={banner.accent}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-transparent" />
            </div>

            {/* Text overlay */}
            <div
              className={cn(
                "flex flex-col items-start justify-center gap-4 bg-sand-100 px-6 py-10 sm:px-10 lg:px-16",
                alternate && "lg:order-1 lg:[direction:rtl]",
              )}
            >
              {banner.title && (
                <h2 className="heading-display text-2xl text-brown-900 sm:text-4xl">
                  {text(banner.title)}
                </h2>
              )}
              {banner.subtitle && (
                <p className="max-w-md text-sm leading-7 text-muted-500 sm:text-base">
                  {text(banner.subtitle)}
                </p>
              )}
              {banner.cta && banner.href && (
                <Link
                  href={href(banner.href)}
                  className="group/cta inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-brown-900 transition-colors hover:text-gold-500"
                >
                  <span className="border-b border-brown-900/30 pb-1 transition-colors group-hover/cta:border-gold-500">
                    {text(banner.cta)}
                  </span>
                  <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-1 rtl:rotate-180 rtl:group-hover/cta:-translate-x-1" />
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
