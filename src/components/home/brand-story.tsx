"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { Reveal } from "@/components/animations/motion";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoNote } from "@/components/ui/demo-note";

/** SECTION 08 — BRAND STORY. Elegant intro with editorial image. */
export function BrandStorySection() {
  const { dict, href } = useI18n();
  const s = dict.home.brandStory;

  return (
    <section className="border-y border-line bg-sand-50 py-16 lg:py-24" aria-labelledby="story-title">
      <div className="container-lux grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 id="story-title" className="heading-display mt-4 text-3xl text-brown-900 sm:text-4xl lg:text-5xl">
            {s.title}
          </h2>
          <p className="mt-6 text-sm leading-8 text-muted-500 sm:text-base">{s.body1}</p>
          <p className="mt-4 text-sm leading-8 text-muted-500 sm:text-base">{s.body2}</p>
          <div className="mt-8 flex items-center gap-4">
            <Link href={href("/about")} className="btn-primary group">
              {s.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="img-zoom-wrap relative aspect-[4/5] overflow-hidden">
            <SmartImage
              src="/images/banners/b-story.jpg"
              alt={s.imageCaption}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              accent="#4A342A"
            />
            <div className="absolute inset-0 border border-gold-400/30" />
          </div>
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.25em] text-muted-500">
            {s.imageCaption}
          </p>
          <div className="mt-4 flex justify-center">
            <DemoNote message={dict.common.demoNote} className="max-w-md justify-center text-center" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
