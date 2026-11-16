"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { Reveal } from "@/components/animations/motion";

/**
 * SECTION 02 — RECENT ARRIVALS.
 * Full-width editorial banner with centered content and a subtle reveal.
 */
export function RecentArrivals() {
  const { dict, href } = useI18n();
  const s = dict.home.recentArrivals;

  return (
    <section className="relative overflow-hidden" aria-labelledby="recent-arrivals-title">
      <div
        className="absolute inset-0 bg-brown-900"
        style={{
          backgroundImage: "radial-gradient(120% 100% at 50% 0%, #8a6d3b44 0%, transparent 60%), url(/images/banners/b-recent.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-brown-900/55" aria-hidden />

      <div className="container-lux relative flex min-h-[420px] flex-col items-center justify-center py-24 text-center lg:min-h-[480px]">
        <Reveal>
          <p className="eyebrow !text-gold-400">{s.eyebrow}</p>
          <h2
            id="recent-arrivals-title"
            className="heading-display mt-4 text-3xl text-sand-50 sm:text-5xl"
          >
            {s.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-sand-100/80 sm:text-base">
            {s.description}
          </p>
          <Link
            href={href("/new-arrivals")}
            className="btn-gold group mt-8"
          >
            {s.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
