"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { discountPercent } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/utils/format";
import { SmartImage } from "@/components/ui/smart-image";
import { Price } from "@/components/ui/price";
import { RatingStars } from "@/components/ui/rating-stars";

/**
 * Reusable product card — used on home sections, shop grid, carousels,
 * wishlist and related products. Never imports dummy data directly: it
 * renders whatever `Product` the data layer supplies.
 */
export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { dict, text, href, format } = useI18n();
  const addItem = useCartStore((s) => s.addItem);
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);
  const wishlist = useWishlistStore();
  const toast = useToast();

  const [hovered, setHovered] = useState(false);
  const wished = wishlist.productIds.includes(product.id);
  const discount = discountPercent(product);

  const secondaryImage = product.images[1];

  const handleAdd = () => {
    // Adds the first in-stock variation (or the product itself).
    const variation = product.variations?.find((x) => x.inStock) ?? undefined;
    addItem(product.id, variation?.id, 1);
    toast(dict.toasts.addedToCart, "success");
    setMiniCartOpen(true);
  };

  const handleWishlist = () => {
    const added = wishlist.toggle(product.id);
    toast(added ? dict.toasts.addedToWishlist : dict.toasts.removedFromWishlist, "success");
  };

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col bg-sand-50 transition-colors duration-300 hover:bg-white",
        className,
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-reveal
    >
      {/* Image area */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand-100">
        <Link
          href={href(`/product/${product.slug}`)}
          className="absolute inset-0 z-10"
          aria-label={text(product.name)}
        />
        <SmartImage
          src={hovered && secondaryImage ? secondaryImage : product.images[0]}
          alt={text(product.name)}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-all duration-700 ease-[var(--ease-lux)]",
            hovered && secondaryImage ? "opacity-0" : "opacity-100",
          )}
          accent="#D6C3AA"
        />
        {secondaryImage && (
          <SmartImage
            src={secondaryImage}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition-all duration-700 ease-[var(--ease-lux)]",
              hovered ? "opacity-100" : "opacity-0",
            )}
            accent="#B89A63"
          />
        )}

        {/* Flags */}
        <div className="absolute start-3 top-3 z-20 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-brown-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-sand-50">
              {dict.common.new}
            </span>
          )}
          {discount !== null && (
            <span className="bg-gold-400 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-brown-900">
              {format("{{value}}% {{off}}", { value: discount, off: dict.common.off })}
            </span>
          )}
          {product.isBestSeller && (
            <span className="border border-brown-900/20 bg-sand-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-brown-900">
              {dict.common.bestSeller}
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wished ? dict.product.removeWishlist : dict.product.addWishlist}
          aria-pressed={wished}
          className="absolute end-3 top-3 z-20 flex size-9 items-center justify-center bg-sand-50/90 text-brown-900 shadow-sm backdrop-blur transition-all hover:scale-110 hover:text-red-700"
        >
          <Heart className={cn("size-4", wished && "fill-red-700 text-red-700")} />
        </button>

        {/* Quick add (desktop hover) */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={cn(
            "absolute bottom-0 inset-x-0 z-20 hidden translate-y-2 items-center justify-center gap-2 bg-brown-900/95 py-3 text-xs font-medium tracking-wide text-sand-50 opacity-0 transition-all duration-300 ease-[var(--ease-lux)] hover:bg-gold-500 hover:text-brown-900 disabled:cursor-not-allowed disabled:bg-brown-900/60 sm:flex sm:group-hover:translate-y-0 sm:group-hover:opacity-100",
          )}
        >
          <ShoppingBag className="size-4" />
          {product.inStock ? dict.common.addToCart : dict.common.soldOut}
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-5 pt-4 text-start">
        <p className="text-[11px] font-medium uppercase tracking-widest text-muted-500">
          {text(product.fragranceFamily)}
        </p>
        <h3 className="text-sm font-semibold leading-6 text-brown-900">
          <Link href={href(`/product/${product.slug}`)} className="transition-colors hover:text-gold-500">
            {text(product.name)}
          </Link>
        </h3>
        {product.rating && (
          <div className="flex items-center gap-1.5">
            <RatingStars value={product.rating.average} />
            <span className="text-[11px] text-muted-500">({product.rating.count})</span>
          </div>
        )}
        <div className="mt-auto pt-2">
          <Price
            amount={product.salePrice ?? product.price}
            compareAmount={product.salePrice !== undefined ? product.price : undefined}
          />
        </div>
        {/* Mobile add button */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className="mt-2 flex items-center justify-center gap-2 border border-brown-900/25 py-2.5 text-xs font-medium text-brown-900 transition-colors hover:bg-brown-900 hover:text-sand-50 disabled:opacity-40 sm:hidden"
        >
          <ShoppingBag className="size-3.5" />
          {product.inStock ? dict.common.addToCart : dict.common.soldOut}
        </button>
      </div>
    </article>
  );
}
