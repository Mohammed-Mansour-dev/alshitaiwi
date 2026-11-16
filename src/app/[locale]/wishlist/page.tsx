"use client";

import Link from "next/link";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { useToast } from "@/store/toast";
import { getProductsByIdsSync } from "@/lib/services/product-lookup";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductCard } from "@/components/products/product-card";
import { SmartImage } from "@/components/ui/smart-image";
import { Price } from "@/components/ui/price";
import { useGsapContext } from "@/components/animations/motion";
import gsap from "gsap";

export default function WishlistPage() {
  return (
    <PageShell>
      <WishlistInner />
    </PageShell>
  );
}

function WishlistInner() {
  const { dict, text, format, href } = useI18n();
  const productIds = useWishlistStore((s) => s.productIds);
  const remove = useWishlistStore((s) => s.remove);
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToast();

  const products = getProductsByIdsSync(productIds);

  /* Grid entrance animation. */
  const scope = useGsapContext(() => {
    gsap.fromTo(
      "[data-reveal]",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "all" },
    );
  }, [products.length]);

  return (
    <>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.wishlist.title }]} />
      <header className="mb-8 mt-6">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{dict.wishlist.title}</h1>
        {products.length > 0 && (
          <p className="mt-2 text-sm text-muted-500">
            {format(dict.wishlist.count, { count: products.length })}
          </p>
        )}
      </header>

      {products.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <Heart className="size-12 text-sand-300" aria-hidden />
          <p className="heading-display text-xl">{dict.wishlist.empty}</p>
          <p className="max-w-sm text-sm text-muted-500">{dict.wishlist.emptyDescription}</p>
          <Link href={href("/shop")} className="btn-primary mt-2">
            {dict.wishlist.browse}
          </Link>
        </div>
      ) : (
        <>
          {/* Line-style list with add-to-cart / remove actions */}
          <ul className="divide-y divide-line border-y border-line">
            {products.map((product) => {
              const variation = product.variations?.find((v) => v.inStock) ?? product.variations?.[0];
              return (
                <li key={product.id} className="flex flex-wrap items-center gap-4 py-5 sm:gap-6" data-reveal>
                  <Link href={href(`/product/${product.slug}`)} className="relative h-24 w-20 shrink-0 overflow-hidden bg-sand-100">
                    <SmartImage src={product.images[0]} alt={text(product.name)} fill sizes="80px" className="object-cover" accent="#D6C3AA" />
                  </Link>
                  <div className="min-w-40 flex-1">
                    <Link href={href(`/product/${product.slug}`)} className="text-sm font-semibold text-brown-900 hover:text-gold-500">
                      {text(product.name)}
                    </Link>
                    <p className="mt-1 text-xs text-muted-500">{text(product.fragranceFamily)}</p>
                  </div>
                  <Price amount={product.salePrice ?? product.price} compareAmount={product.salePrice !== undefined ? product.price : undefined} />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addItem(product.id, variation?.id, 1);
                        toast(dict.wishlist.added, "success");
                      }}
                      disabled={!product.inStock}
                      className="btn-primary !px-4 !py-2 text-xs"
                    >
                      <ShoppingBag className="size-3.5" />
                      {dict.wishlist.addToCart}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        remove(product.id);
                        toast(dict.wishlist.removedToast, "info");
                      }}
                      aria-label={dict.wishlist.remove}
                      className="flex size-9 items-center justify-center border border-line text-muted-500 transition-colors hover:border-red-700 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-16">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-muted-500">
              {dict.product.related}
            </h2>
            <div ref={scope} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {products.slice(0, 4).map((p) => (
                <ProductCard key={`card-${p.id}`} product={p} />
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
