"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useHeaderUiStore } from "@/store/header-ui";
import { prefersReducedMotion } from "@/components/animations/motion";
import { HERO_MEDIA } from "@/lib/data/hero-media";
import { BrandLogo } from "@/components/layout/brand-logo";

/**
 * SECTION 01 — CINEMATIC HERO.
 *
 * - Full-viewport campaign video background (placeholder asset) with a
 *   slow-zoom poster fallback that stays beautiful if the video fails.
 * - The centered brand logo flies into its header slot on scroll (desktop):
 *   one continuous GSAP-scrubbed transition, no layout jumps.
 */
export function Hero() {
  const { dict, href } = useI18n();
  const setLogoVisible = useHeaderUiStore((s) => s.setLogoVisible);
  const heroRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const flyingRef = useRef<HTMLDivElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  /* Logo flight animation (desktop, motion allowed). */
  useEffect(() => {
    const hero = heroRef.current;
    const flying = flyingRef.current;
    if (!hero || !flying) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);

      const target = () => {
        const headerLogo = document.querySelector<HTMLElement>("[data-header-logo]");
        if (!headerLogo) return null;
        const rect = headerLogo.getBoundingClientRect();
        return {
          dx: rect.left + rect.width / 2 - window.innerWidth / 2,
          dy: rect.top + rect.height / 2 - (window.innerHeight * 0.38 + rect.height * 0.27),
          endScale: Math.min(0.9, rect.width / 300),
        };
      };

      // The header logo starts hidden; the flying logo replaces it.
      setLogoVisible(false);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          flying,
          { x: 0, y: 0, scale: 2.2, visibility: "visible" },
          {
            x: () => target()?.dx ?? 0,
            y: () => target()?.dy ?? 0,
            scale: () => target()?.endScale ?? 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom 55%",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onLeave: () => {
                setLogoVisible(true);
                gsap.set(flying, { visibility: "hidden" });
              },
              onEnterBack: () => {
                setLogoVisible(false);
                gsap.set(flying, { visibility: "visible" });
              },
            },
          },
        );
      }, hero);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      setLogoVisible(true);
    };
  }, [setLogoVisible]);

  /* Poster slow-zoom for cinematic fallback. */
  useEffect(() => {
    const poster = posterRef.current;
    if (!poster || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        poster,
        { scale: 1.1 },
        {
          scale: 1.24,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, poster);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-brown-900"
      aria-label={dict.hero.title}
    >
      {/* Poster background (always present; doubles as video fallback) */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={posterRef}
          className="absolute inset-0 will-change-transform"
          style={{
            backgroundImage: `radial-gradient(120% 100% at 50% 0%, #8a6d3b55 0%, transparent 60%), url(${HERO_MEDIA.posterSrc})`,
            backgroundColor: "#3A332D",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          role="img"
          aria-label={dict.hero.eyebrow}
        />
      </div>

      {/* Campaign video (optional placeholder asset) */}
      {!videoFailed && (
        <video
          className="absolute inset-0 size-full object-cover"
          src={HERO_MEDIA.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          aria-hidden
        />
      )}

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-brown-900/60 via-brown-900/25 to-brown-900/70" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-sand-100 to-transparent" />

      {/* Flying logo (desktop only) */}
      <div
        ref={flyingRef}
        className="invisible fixed z-40 hidden lg:block"
        style={{ left: "calc(50% - 130px)", top: "38vh", width: 260 }}
        aria-hidden
      >
        <BrandLogo />
      </div>

      {/* Content */}
      <div className="container-lux relative z-10 flex h-full flex-col items-center justify-center pb-24 text-center">
        <div className="mb-6 flex flex-col items-center gap-2 lg:hidden">
          <BrandLogo variant="light" className="scale-110" />
        </div>
        <p className="eyebrow !text-gold-400">{dict.hero.eyebrow}</p>
        <h1 className="heading-display mt-4 max-w-2xl text-4xl leading-tight text-sand-50 sm:text-5xl lg:text-6xl">
          {dict.hero.title}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-sand-100/85 sm:text-base">
          {dict.hero.subtitle}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link href={href("/shop")} className="btn-gold min-w-56 justify-center">
            {dict.hero.cta}
          </Link>
          <Link
            href={href("/new-arrivals")}
            className="btn-outline min-w-56 justify-center !border-sand-50/60 !text-sand-50 hover:!bg-sand-50 hover:!text-brown-900"
          >
            {dict.hero.secondaryCta}
          </Link>
        </div>
        <span className="mt-14 hidden items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-sand-100/60 lg:flex">
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
          {dict.hero.scrollHint}
        </span>
      </div>
    </section>
  );
}
