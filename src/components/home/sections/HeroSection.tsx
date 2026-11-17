import { useI18n } from "@/providers/i18n-provider";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image"
import Link from "next/link";

const HeroSection = () => {
  const { dict, href, text, locale } = useI18n();

  return (
    <section className="relative isolate min-h-170 h-[92svh] max-h-245 overflow-hidden bg-brown-900 text-sand-50" aria-labelledby="home-title">
      {/* Background Video with Poster Fallback */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/HeroBg.webp"
        preload="auto"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src="/videos/HeroBg2026.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay Gradients for Contrast */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,17,15,.76),rgba(20,17,15,.18)_60%,rgba(20,17,15,.42))]" />
      {/* <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#27221f]/80 via-transparent to-[#27221f]/25" /> */}

      <div className="container-lux relative flex h-full flex-col items-center justify-center pb-16 text-center lg:items-start lg:text-start">
        <div className="mb-7 lg:hidden">
          <Image src="/logos/logo.svg" alt={dict.brand.name} width={240} height={90} className="h-16 w-auto" priority />
        </div>
        <p className="eyebrow text-[#d7bd8c]!">{dict.hero.eyebrow}</p>
        <h1 id="home-title" className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] sm:text-6xl lg:text-8xl">
          {dict.hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-sand-50/80 sm:text-base">{dict.hero.subtitle}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
          <Link href={href("/shop")} className="inline-flex min-h-12 items-center gap-3 bg-[#aa8c55] px-7 text-sm font-medium text-brown-900 transition hover:bg-[#d7bd8c]">
            {dict.hero.cta}<ArrowUpRight className="size-4" />
          </Link>
          <Link href={href("/collections")} className="inline-flex min-h-12 items-center border border-white/50 px-7 text-sm text-white transition hover:border-white hover:bg-white/10">
            {dict.nav.collections}
          </Link>
        </div>
        <div className="absolute bottom-9 inset-s-4 flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-white/65">
          <span className="h-px w-10 bg-[#aa8c55]" />{dict.hero.scrollHint}<ArrowDown className="size-3" />
        </div>
      </div>
    </section>
  )
}

export default HeroSection;