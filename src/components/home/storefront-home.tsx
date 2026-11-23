"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {  ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import type { Banner, Branch, Category, Product } from "@/types";
import type { Brand } from "@/lib/data/brands";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "@/store/toast";
import { Price } from "@/components/ui/price";
import HeroSection from "./sections/HeroSection";
import ShopByCategory from "./sections/ShopByCategory";
import SelectedProducts from "./sections/SelectedProducts";
import BranchesAndLocations from "./sections/BranchesAndLocations";
import { BrandStorySection } from "./brand-story";


type StorefrontHomeProps = {
  products: Product[];
  categories: Category[];
  banners: Banner[];
  branches: Branch[];
  brands: Brand[];
};

/** Project authored home experience: editorial storytelling first, shopping close at hand. */
export function StorefrontHome({ products, categories, banners, branches }: StorefrontHomeProps) {
  const { dict, href, locale } = useI18n();

  const offers = useMemo(() => products.filter((product) => product.salePrice).slice(0, 8), [products]);
  const selectedBanners = banners.slice(0, 4);

 

 

  return (
    <>
    <HeroSection />

    <BrandStorySection />
    <section className="overflow-hidden border-y border-[#27221f]/10 bg-[#f8f5f0] py-12" aria-label={locale === "ar" ? "علامات عطرية" : "Fragrance houses"}>
        <div className="container-lux mb-7 text-center text-lg uppercase tracking-[.28em] text-[#81766c]">{locale === "ar" ? "بيوت عطرية مختارة" : "Selected fragrance houses"}</div>
        <div className="brand-marquee" dir="ltr">
          <div className="brand-marquee__track">
            {[0, 1].map((copy) => <div className="brand-marquee__group" key={copy} aria-hidden={copy === 1}>
              {BRAND_LOGOS.map((brand) => <div className="brand-marquee__item" key={brand.file}>
                <Image className="w-80" src={`/logos/brands/${brand.file}.svg`} alt={copy === 0 ? brand.name : ""} width={90} height={72} />
              </div>)}
            </div>)}
          </div>
        </div>
      </section>
<ShopByCategory categories={categories} />
    

      <section className="relative isolate flex min-h-screen!   items-end overflow-hidden bg-[#27221f] text-white sm:min-h-[500px]" aria-labelledby="arrivals-title">
        <Image src="/images/newArrived.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-300 from-brown-500 via-transparent to-transparent" />
        <div className="container-lux py-20 ">
          <p className="eyebrow !text-[#d7bd8c]">{dict.home.recentArrivals.eyebrow}</p>
          <h2 id="arrivals-title" className=" mt-4 max-w-3xl font-display text-4xl sm:text-6xl">{dict.home.recentArrivals.title}</h2>
          <p className=" mt-5 max-w-xl text-sm leading-7 text-white">{dict.home.recentArrivals.description}</p>
          <Link href={href("/new-arrivals")} className="mt-8 inline-flex min-h-12 items-center gap-3 border  border-white text-white bg-[#dfa349] rounded-2xl px-7 text-sm transition hover:bg-[#aa8c55] hover:text-[#27221f]">{dict.home.recentArrivals.cta}<ArrowUpRight className="size-4" /></Link>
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

  <SelectedProducts banners={selectedBanners}  />

     

<BranchesAndLocations Branches={branches} />
    
    </>
  );
}

const BRAND_LOGOS = [
  { file: "lattafa", name: "Lattafa — لطافة" },
  { file: "niche-emarati", name: "Lattafa Pride / Niche Emarati — نيش إماراتي" },
  { file: "almas", name: "ALMAS PERFUMES — ألماس للعطور" },
  { file: "emporio-armani", name: "Emporio Armani — امبوريو أرماني" },
  { file: "jean-antoine", name: "Jean Antoine — جان أنطوان" },
  { file: "le-bonheur", name: "Le Bonheur Perfumes — لوبونور للعطور" },
  { file: "asdaaf", name: "Asdaaf — أصداف" },
  { file: "dkhoon-al-emarati", name: "Dkhoon Al Emarati — دخون الإماراتية" },
  { file: "fragrance-world", name: "Fragrance World — فراغرانس وورلد" },
];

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
    <div className="relative aspect-4/5 overflow-hidden bg-sand-200">
      <Link href={href(`/product/${product.slug}`)} aria-label={text(product.name)} className="absolute inset-0 z-[1]" />
      <Image src={product.images[0]} alt={text(product.name)} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
      <button type="button" onClick={() => { const added = toggleWishlist(product.id); pushToast(added ? dict.toasts.addedToWishlist : dict.toasts.removedFromWishlist, "success"); }} aria-label={saved ? dict.product.removeWishlist : dict.product.addWishlist} aria-pressed={saved} className="absolute end-3 top-3 z-[2] grid size-9 place-items-center rounded-full bg-[#f8f5f0]/90"><Heart className={`size-4 ${saved ? "fill-[#aa8c55] text-[#aa8c55]" : ""}`} /></button>
      {product.salePrice && <span className="absolute inset-s-3 top-3 z-2 bg-brown-900 px-2.5 py-1 text-[10px] text-white">{dict.common.sale}</span>}
      <button type="button" onClick={add} disabled={!product.inStock} className="absolute inset-x-0 bottom-0 z-[2] flex min-h-11 translate-y-0 items-center justify-center gap-2 bg-[#27221f]/95 text-xs text-white transition-transform sm:translate-y-full sm:group-hover:translate-y-0 disabled:opacity-50"><ShoppingBag className="size-4" />{dict.common.addToCart}</button>
    </div>
    <div className="pt-3"><p className="text-[10px] uppercase tracking-[.2em] text-muted-500">{text(product.fragranceFamily)}</p><Link href={href(`/product/${product.slug}`)} className="mt-1 block font-medium">{text(product.name)}</Link><Price amount={product.salePrice ?? product.price} compareAmount={product.salePrice ? product.price : undefined} className="mt-2" size="sm" /></div>
  </article>;
}
