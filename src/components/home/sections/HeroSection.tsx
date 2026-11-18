"use client";

import { useI18n } from "@/providers/i18n-provider";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  const { dict, href } = useI18n();

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-brown-900 text-sand-50"
      aria-labelledby="home-title"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/HeroBg.webp"
        preload="auto"
        className="absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover"
      >
        <source src="/videos/HeroBg2026.mp4" type="video/mp4" />
      </video>

      {/* Modern Cinematic Vignette: Clear center, rich bottom anchor */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14110f] via-[#14110f]/35 to-[#14110f]/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,transparent_20%,rgba(20,17,15,0.65)_100%)]" />

    <div className="" ></div>

      {/* Bottom Editorial Grid */}
      <div className="container-lux  mt-auto pb-10 pt-20 sm:pb-14">
        <div className="grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Oversized Tight-Tracked Display Title */}
          <div className="lg:col-span-7">
            <h1
              id="home-title"
              className="font-display text-5xl font-normal leading-[0.96] tracking-[-0.03em] text-sand-50 sm:text-7xl xl:text-[5.5rem]"
            >
              {dict.hero.title}
            </h1>
          </div>

          {/* Right 5 Cols: Subtitle + Modern Pill CTAs */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-sand-50/75 sm:text-base">
              {dict.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={href("/shop")}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#d7bd8c] px-7 text-sm font-medium text-brown-900 transition-all duration-300 hover:bg-sand-50 hover:shadow-[0_0_30px_rgba(215,189,140,0.35)]"
              >
                <span>{dict.hero.cta}</span>
                <span className="flex size-6 items-center justify-center rounded-full bg-brown-900/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>

              <Link
                href={href("/collections")}
                className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/5 px-7 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white/15"
              >
                {dict.nav.collections}
              </Link>
            </div>
          </div>
        </div>

     
      </div>
    </section>
  );
};

export default HeroSection;