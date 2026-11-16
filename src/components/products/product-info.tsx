"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Truck, PackageCheck, PackageX, Info } from "lucide-react";
import type { Product, ProductVariation } from "@/types";
import { discountPercent } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToast } from "@/store/toast";
import { getBrand } from "@/lib/data/brands";
import { getCategory } from "@/lib/data/categories";
import { useCurrencyStore } from "@/store/currency";
import { EXCHANGE_RATES, formatPrice } from "@/lib/utils/currency";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { RatingStars } from "@/components/ui/rating-stars";
import { DemoNote } from "@/components/ui/demo-note";
import { cn } from "@/lib/utils/format";

/** Product purchase panel: variations, quantity, add to cart / buy now, wishlist. */
export function ProductInfo({ product }: { product: Product }) {
  const { dict, text, format, href, locale } = useI18n();
  const router = useRouter();
  const currency = useCurrencyStore((s) => s.currency);
  const addItem = useCartStore((s) => s.addItem);
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);
  const wishlist = useWishlistStore();
  const toast = useToast();

  const firstInStock = product.variations?.find((v) => v.inStock) ?? product.variations?.[0];
  const [variationId, setVariationId] = useState<string | undefined>(firstInStock?.id);
  const [quantity, setQuantity] = useState(1);

  const variation: ProductVariation | undefined = product.variations?.find(
    (v) => v.id === variationId,
  );
  const brand = getBrand(product.brandId);
  const category = getCategory(product.categoryId);
  const wished = wishlist.productIds.includes(product.id);
  const discount = discountPercent(product);

  const price = variation ? (variation.salePrice ?? variation.price) : (product.salePrice ?? product.price);
  const compare = variation ? variation.salePrice !== undefined ? variation.price : undefined : product.salePrice !== undefined ? product.price : undefined;
  const inStock = variation ? variation.inStock : product.inStock;

  const handleAdd = (goToCheckout = false) => {
    addItem(product.id, variationId, quantity);
    if (goToCheckout) {
      router.push(href("/checkout"));
      return;
    }
    toast(dict.toasts.addedToCart, "success");
    setMiniCartOpen(true);
  };

  const handleWishlist = () => {
    const added = wishlist.toggle(product.id);
    toast(added ? dict.toasts.addedToWishlist : dict.toasts.removedFromWishlist, "success");
  };

  const spec = product.notes
    ? [
        { label: dict.product.family, value: text(product.fragranceFamily) },
        {
          label: dict.product.gender,
          value:
            product.gender === "men"
              ? dict.shop.filters.genderMen
              : product.gender === "women"
                ? dict.shop.filters.genderWomen
                : dict.shop.filters.genderUnisex,
        },
        { label: dict.product.volume, value: variation?.volume ?? (product.variations?.length ? "—" : "100ml") },
        { label: dict.product.sku, value: variation?.sku ?? product.sku },
      ]
    : [
        { label: dict.product.family, value: text(product.fragranceFamily) },
        { label: dict.product.volume, value: variation?.volume ?? "100ml" },
        { label: dict.product.sku, value: variation?.sku ?? product.sku },
      ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-500">
          <span className="font-medium uppercase tracking-widest text-gold-500">
            {text(brand?.name)}
          </span>
          <span aria-hidden>•</span>
          <span>{text(category?.name)}</span>
        </div>
        <h1 className="heading-display mt-2 text-3xl leading-tight text-brown-900 sm:text-4xl">
          {text(product.name)}
        </h1>
        <p className="mt-2 text-xs text-muted-500">
          {dict.product.sku}: <span dir="ltr">{variation?.sku ?? product.sku}</span>
        </p>
        {product.rating && (
          <div className="mt-3 flex items-center gap-2">
            <RatingStars value={product.rating.average} />
            <span className="text-xs text-muted-500">
              {product.rating.average} ({format("{{count}} {{reviews}}", { count: product.rating.count, reviews: dict.common.reviews })})
            </span>
          </div>
        )}
      </div>

      {/* Price + availability */}
      <div className="flex flex-wrap items-center gap-4">
        <Price amount={price} compareAmount={compare} size="lg" />
        {discount !== null && (
          <span className="bg-gold-400 px-2 py-1 text-xs font-semibold text-brown-900">
            {format("{{value}}% {{off}}", { value: discount, off: dict.common.off })}
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-xs font-medium",
            inStock ? "text-green-800" : "text-red-700",
          )}
        >
          {inStock ? <PackageCheck className="size-4" /> : <PackageX className="size-4" />}
          {inStock ? dict.common.inStock : dict.common.outOfStock}
        </span>
      </div>

      <p className="text-sm leading-7 text-muted-500">{text(product.description)}</p>

      {/* Variation selector */}
      {product.variations && product.variations.length > 0 && (
        <div>
          <p className="field-label">{dict.product.selectVolume}</p>
          <div className="flex flex-wrap gap-2">
            {product.variations.map((v) => (
              <button
                key={v.id}
                type="button"
                disabled={!v.inStock}
                onClick={() => setVariationId(v.id)}
                aria-pressed={variationId === v.id}
                className={cn(
                  "border px-4 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  variationId === v.id
                    ? "border-brown-900 bg-brown-900 text-sand-50"
                    : "border-line bg-sand-50 text-brown-900 hover:border-brown-900",
                )}
              >
                {v.volume}
                {v.salePrice && v.inStock && (
                  <span className="ms-2 text-[11px] text-gold-400" suppressHydrationWarning>
                    {formatPrice(v.salePrice, { from: EXCHANGE_RATES.base, to: currency, locale })}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-stretch gap-3">
        <div className="flex items-center">
          <QuantityStepper value={quantity} onChange={setQuantity} ariaLabel={dict.product.quantity} />
        </div>
        <button type="button" onClick={() => handleAdd(false)} disabled={!inStock} className="btn-primary flex-1 sm:flex-none sm:px-10">
          <ShoppingBag className="size-4" />
          {inStock ? dict.product.addToCart : dict.common.soldOut}
        </button>
        <button type="button" onClick={() => handleAdd(true)} disabled={!inStock} className="btn-gold flex-1 sm:flex-none sm:px-10">
          {dict.product.buyNow}
        </button>
        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={wished}
          aria-label={wished ? dict.product.removeWishlist : dict.product.addWishlist}
          className="flex w-12 items-center justify-center border border-brown-900/25 text-brown-900 transition-colors hover:border-red-700 hover:text-red-700"
        >
          <Heart className={cn("size-5", wished && "fill-red-700 text-red-700")} />
        </button>
      </div>

      {/* Delivery */}
      <div className="flex items-start gap-3 border border-line bg-sand-50 p-4">
        <Truck className="mt-0.5 size-5 shrink-0 text-gold-500" aria-hidden />
        <div>
          <p className="text-sm font-medium text-brown-900">{dict.product.deliveryInfo}</p>
          <p className="mt-1 text-xs leading-6 text-muted-500">{dict.product.deliveryText}</p>
        </div>
      </div>

      {/* Specifications */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
          {dict.product.specifications}
        </h2>
        <dl className="divide-y divide-line border border-line bg-sand-50">
          {spec.map((row) => (
            <div key={row.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-muted-500">{row.label}</dt>
              <dd className="text-end font-medium text-brown-900" dir="auto">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Fragrance notes */}
      {product.notes && (
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
            {dict.product.notesTitle}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                { label: dict.product.notesTop, items: product.notes.top },
                { label: dict.product.notesHeart, items: product.notes.heart },
                { label: dict.product.notesBase, items: product.notes.base },
              ] as const
            ).map((group) => (
              <div key={group.label} className="border border-line bg-sand-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-500">
                  {group.label}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-brown-900">
                  {group.items.map((note, i) => (
                    <li key={i}>{text(note)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-start gap-2 text-xs text-muted-500">
            <Info className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
            {dict.product.notesDemoNote}
          </div>
        </div>
      )}

      {/* Long description */}
      {product.longDescription && (
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
            {dict.product.descriptionTitle}
          </h2>
          <p className="text-sm leading-8 text-muted-500">{text(product.longDescription)}</p>
        </div>
      )}

      <DemoNote message={dict.common.demoNote} />
    </div>
  );
}
