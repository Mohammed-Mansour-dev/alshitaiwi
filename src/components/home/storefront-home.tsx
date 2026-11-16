"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Banner, Branch, Category, Product } from "@/types";
import type { Brand } from "@/lib/data/brands";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "@/store/toast";
import { useHeaderUiStore } from "@/store/header-ui";
import { Price } from "@/components/ui/price";

type StorefrontHomeProps = {
  products: Product[];
  categories: Category[];
  banners: Banner[];
  branches: Branch[];
  brands: Brand[];
};

/** Project authored home experience: editorial storytelling first, shopping close at hand. */
export function StorefrontHome({ products, categories, banners, branches, brands }: StorefrontHomeProps) {
  const { dict, href, text, locale } = useI18n();
  const categoryTrack = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const flyingMark = useRef<HTMLDivElement>(null);
  const setLogoVisible = useHeaderUiStore((s) => s.setLogoVisible);
  const [scrollProgress, setScrollProgress] = useState(0);
  const direction = locale === "ar" ? "rtl" : "ltr";
  const offers = useMemo(() => products.filter((product) => product.salePrice).slice(0, 8), [products]);
  const categoryList = categories.filter((category) => !category.isPseudo).slice(0, 8);
  const selectedBanners = banners.slice(0, 4);

  useEffect(() => {
    const section = hero.current;
    const mark = flyingMark.current;
    if (!section || !mark) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const destination = () => {
        const slot = document.querySelector<HTMLElement>("[data-header-logo]");
        const rect = slot?.getBoundingClientRect();
        if (!rect) return { x: 0, y: 0, scale: 0.7 };
        return {
          x: rect.left + rect.width / 2 - window.innerWidth / 2,
          y: rect.top + rect.height / 2 - window.innerHeight * 0.39,
          scale: Math.min(0.8, rect.width / mark.clientWidth),
        };
      };
      const context = gsap.context(() => {
        gsap.fromTo(mark, { autoAlpha: 1, x: 0, y: 0, scale: 1.55 }, {
          x: () => destination().x,
          y: () => destination().y,
          scale: () => destination().scale,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom 45%",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => setLogoVisible(self.progress >= 0.98),
            onRefresh: (self) => setLogoVisible(self.progress >= 0.98),
          },
        });
      }, section);
      return () => context.revert();
    });
    return () => {
      media.revert();
      setLogoVisible(true);
    };
  }, [setLogoVisible]);

  const moveCategories = (step: number) => {
    const track = categoryTrack.current;
    if (!track) return;
    const amount = Math.max(220, Math.round(track.clientWidth * 0.65));
    track.scrollBy({ left: direction === "rtl" ? -step * amount : step * amount, behavior: "smooth" });
  };

  const updateProgress = () => {
    const track = categoryTrack.current;
    if (!track) return;
    const range = track.scrollWidth - track.clientWidth;
    if (range <= 0) return setScrollProgress(100);
    setScrollProgress(Math.min(100, Math.max(0, (Math.abs(track.scrollLeft) / range) * 100)));
  };

  return (
    <>
      <section ref={hero} className="relative isolate min-h-[680px] h-[92svh] max-h-[980px] overflow-hidden bg-[#27221f] text-[#f8f5f0]" aria-labelledby="home-title">
        <Image src="/images/banners/hero-poster.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,17,15,.76),rgba(20,17,15,.18)_60%,rgba(20,17,15,.42))]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#27221f]/80 via-transparent to-[#27221f]/25" />

        <div className="container-lux relative flex h-full flex-col items-center justify-center pb-16 text-center lg:items-start lg:text-start">
          <div className="mb-7 lg:hidden"><Image src="/logos/logo.svg" alt={dict.brand.name} width={240} height={90} className="h-16 w-auto" priority /></div>
          <p className="eyebrow !text-[#d7bd8c]">{dict.hero.eyebrow}</p>
          <h1 id="home-title" className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] sm:text-6xl lg:text-8xl">
            {dict.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#f8f5f0]/80 sm:text-base">{dict.hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href={href("/shop")} className="inline-flex min-h-12 items-center gap-3 bg-[#aa8c55] px-7 text-sm font-medium text-[#27221f] transition hover:bg-[#d7bd8c]">
              {dict.hero.cta}<ArrowUpRight className="size-4" />
            </Link>
            <Link href={href("/collections")} className="inline-flex min-h-12 items-center border border-white/50 px-7 text-sm text-white transition hover:border-white hover:bg-white/10">
              {dict.nav.collections}
            </Link>
          </div>
          <div className="absolute bottom-9 start-4 flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-white/65">
            <span className="h-px w-10 bg-[#aa8c55]" />{dict.hero.scrollHint}<ArrowDown className="size-3" />
          </div>
        </div>

        <div ref={flyingMark} className="pointer-events-none invisible fixed left-1/2 top-[39vh] z-[60] hidden w-[260px] -translate-x-1/2 lg:block" aria-hidden>
          <Image src="/logos/logo.svg" alt="" width={260} height={98} className="h-auto w-full" priority />
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="categories-title">
        <div className="container-lux">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div><p className="eyebrow">{dict.home.shopByCategory.eyebrow}</p><h2 id="categories-title" className="mt-2 font-display text-4xl sm:text-5xl">{dict.home.shopByCategory.title}</h2></div>
            <div className="hidden gap-2 sm:flex">
              <button onClick={() => moveCategories(-1)} aria-label={locale === "ar" ? "السابق" : "Previous categories"} className="grid size-11 place-items-center rounded-full border border-[#27221f]/20 transition hover:bg-[#27221f] hover:text-white">{direction === "rtl" ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}</button>
              <button onClick={() => moveCategories(1)} aria-label={locale === "ar" ? "التالي" : "Next categories"} className="grid size-11 place-items-center rounded-full border border-[#27221f]/20 transition hover:bg-[#27221f] hover:text-white">{direction === "rtl" ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}</button>
            </div>
          </div>
          <p className="mb-8 max-w-2xl text-sm leading-7 text-[#81766c]">{dict.home.shopByCategory.description}</p>
          <div ref={categoryTrack} onScroll={updateProgress} dir={direction} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4">
            {categoryList.map((category) => <Link key={category.id} href={href(`/category/${category.slug}`)} className="group relative aspect-[4/5] w-[58vw] shrink-0 snap-start overflow-hidden bg-[#d6c3aa] sm:w-[34vw] lg:w-[calc(25%-9px)]">
              <Image src={category.image} alt={text(category.name)} fill sizes="(max-width: 640px) 58vw, (max-width: 1024px) 34vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191614]/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white"><span className="text-[10px] uppercase tracking-[.25em] text-[#d7bd8c]">{String(category.sortOrder).padStart(2, "0")}</span><h3 className="mt-2 font-display text-2xl sm:text-3xl">{text(category.name)}</h3></div>
            </Link>)}
          </div>
          <div className="mt-3 h-px bg-[#27221f]/15"><div className="h-px bg-[#aa8c55] transition-[width]" style={{ width: `${scrollProgress}%` }} /></div>
        </div>
      </section>

      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[#27221f] text-white sm:min-h-[500px]" aria-labelledby="arrivals-title">
        <Image src="/images/banners/b-recent.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#211b17]/55" />
        <div className="container-lux py-20 text-center">
          <p className="eyebrow !text-[#d7bd8c]">{dict.home.recentArrivals.eyebrow}</p>
          <h2 id="arrivals-title" className="mx-auto mt-4 max-w-3xl font-display text-4xl sm:text-6xl">{dict.home.recentArrivals.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">{dict.home.recentArrivals.description}</p>
          <Link href={href("/new-arrivals")} className="mt-8 inline-flex min-h-12 items-center gap-3 border border-[#d7bd8c] px-7 text-sm transition hover:bg-[#aa8c55] hover:text-[#27221f]">{dict.home.recentArrivals.cta}<ArrowUpRight className="size-4" /></Link>
        </div>
      </section>

      <section className="bg-[#e5d9ca] py-16 sm:py-20" aria-labelledby="offers-title">
        <div className="container-lux">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">{dict.home.seasonalOffers.eyebrow}</p><h2 id="offers-title" className="mt-2 font-display text-4xl sm:text-5xl">{dict.home.seasonalOffers.title}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#81766c]">{dict.home.seasonalOffers.description}</p></div>
            <Link href={href("/offers")} className="border-b border-[#aa8c55] pb-1 text-sm">{dict.home.seasonalOffers.cta}<span className="ms-2">↗</span></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {offers.slice(0, 4).map((product) => <HomeProduct key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" aria-label={locale === "ar" ? "قصص العطور" : "Fragrance stories"}>
        {selectedBanners.map((banner, index) => <Link key={banner.id} href={href(banner.href ?? "/shop")} className="group relative min-h-[360px] overflow-hidden bg-[#27221f] sm:min-h-[440px]">
          <Image src={banner.image} alt={text(banner.title)} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181513]/80 via-[#181513]/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10"><span className="text-[10px] uppercase tracking-[.3em] text-[#d7bd8c]">0{index + 1} / 04</span><h3 className="mt-3 max-w-md font-display text-3xl sm:text-4xl">{text(banner.title)}</h3><p className="mt-2 text-sm text-white/75">{text(banner.subtitle)}</p><span className="mt-5 inline-flex items-center gap-2 text-sm">{text(banner.cta)}<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span></div>
        </Link>)}
      </section>

      <section className="border-y border-[#27221f]/10 py-14" aria-label={locale === "ar" ? "علامات عطرية" : "Fragrance houses"}>
        <div className="container-lux flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:justify-between">
          <p className="w-full text-center text-[10px] uppercase tracking-[.28em] text-[#81766c] sm:w-auto">{locale === "ar" ? "بيوت عطرية مختارة" : "Selected fragrance houses"}</p>
          {brands.map((brand) => <span key={brand.id} className="font-display text-xl text-[#27221f]/65 sm:text-2xl">{text(brand.name)}</span>)}
        </div>
      </section>

      <section className="bg-[#27221f] py-16 text-[#f8f5f0] sm:py-20" aria-labelledby="branches-title">
        <div className="container-lux grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="eyebrow !text-[#d7bd8c]">{dict.home.branches.eyebrow}</p><h2 id="branches-title" className="mt-3 font-display text-4xl sm:text-5xl">{dict.home.branches.title}</h2><p className="mt-4 max-w-lg text-sm leading-7 text-white/65">{dict.home.branches.description}</p><Link href={href("/branches")} className="mt-7 inline-flex items-center gap-2 border-b border-[#aa8c55] pb-2 text-sm">{dict.home.branches.cta}<ArrowUpRight className="size-4" /></Link></div>
          <div className="grid grid-cols-2 gap-px bg-white/15">{branches.slice(0, 4).map((branch) => <Link key={branch.id} href={href(`/branches/${branch.slug}`)} className="group bg-[#27221f] p-5 transition hover:bg-white/5 sm:p-7"><span className="text-[10px] uppercase tracking-[.25em] text-[#d7bd8c]">Yemen</span><h3 className="mt-3 font-display text-2xl">{text(branch.city)}</h3><span className="mt-4 inline-flex items-center gap-2 text-xs text-white/60">{dict.common.directions}<ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span></Link>)}</div>
        </div>
      </section>
    </>
  );
}

function HomeProduct({ product }: { product: Product }) {
  const { dict, href, text } = useI18n();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.setMiniCartOpen);
  const saved = useWishlistStore((s) => s.productIds.includes(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const pushToast = useToast();
  const variation = product.variations?.find((item) => item.inStock);
  const add = () => {
    addItem(product.id, variation?.id);
    pushToast(dict.toasts.addedToCart, "success");
    openCart(true);
  };
  return <article className="group min-w-0">
    <div className="relative aspect-[4/5] overflow-hidden bg-[#d6c3aa]">
      <Link href={href(`/product/${product.slug}`)} aria-label={text(product.name)} className="absolute inset-0 z-[1]" />
      <Image src={product.images[0]} alt={text(product.name)} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
      <button type="button" onClick={() => { const added = toggleWishlist(product.id); pushToast(added ? dict.toasts.addedToWishlist : dict.toasts.removedFromWishlist, "success"); }} aria-label={saved ? dict.product.removeWishlist : dict.product.addWishlist} aria-pressed={saved} className="absolute end-3 top-3 z-[2] grid size-9 place-items-center rounded-full bg-[#f8f5f0]/90"><Heart className={`size-4 ${saved ? "fill-[#aa8c55] text-[#aa8c55]" : ""}`} /></button>
      {product.salePrice && <span className="absolute start-3 top-3 z-[2] bg-[#27221f] px-2.5 py-1 text-[10px] text-white">{dict.common.sale}</span>}
      <button type="button" onClick={add} disabled={!product.inStock} className="absolute inset-x-0 bottom-0 z-[2] flex min-h-11 translate-y-0 items-center justify-center gap-2 bg-[#27221f]/95 text-xs text-white transition-transform sm:translate-y-full sm:group-hover:translate-y-0 disabled:opacity-50"><ShoppingBag className="size-4" />{dict.common.addToCart}</button>
    </div>
    <div className="pt-3"><p className="text-[10px] uppercase tracking-[.2em] text-[#81766c]">{text(product.fragranceFamily)}</p><Link href={href(`/product/${product.slug}`)} className="mt-1 block font-medium">{text(product.name)}</Link><Price amount={product.salePrice ?? product.price} compareAmount={product.salePrice ? product.price : undefined} className="mt-2" size="sm" /></div>
  </article>;
}
