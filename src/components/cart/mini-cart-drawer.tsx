"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useCurrencyStore } from "@/store/currency";
import { buildLines, calculateTotals, amountToFreeShipping } from "@/lib/services/cart.service";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { SmartImage } from "@/components/ui/smart-image";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { cn } from "@/lib/utils/format";

/**
 * Global slide-out mini cart. Opens on cart-icon click and after adding
 * products; animates in/out with CSS transitions and locks body scroll.
 */
export function MiniCartDrawer() {
  const { dict, text, format, href, locale } = useI18n();
  const { miniCartOpen, setMiniCartOpen, items, setQuantity, removeItem } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);

  const lines = buildLines(items);
  const totals = calculateTotals({ lines });
  const remaining = amountToFreeShipping(totals.subtotal);

  /* Lock scroll while open. */
  useEffect(() => {
    document.body.style.overflow = miniCartOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMiniCartOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [miniCartOpen, setMiniCartOpen]);

  return (
    <div
      className={cn("fixed inset-0 z-90", miniCartOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!miniCartOpen}
    >
      <div
        onClick={() => setMiniCartOpen(false)}
        className={cn(
          "absolute inset-0 bg-brown-900/50 backdrop-blur-sm transition-opacity duration-300",
          miniCartOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal={miniCartOpen}
        aria-label={dict.miniCart.title}
        className={cn(
          "absolute end-0 top-0 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-2xl transition-transform duration-500 ease-[var(--ease-lux)]",
          miniCartOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="heading-display flex items-center gap-2 text-xl">
            <ShoppingBag className="size-5 text-gold-500" />
            {dict.miniCart.title}
          </h2>
          <button
            type="button"
            onClick={() => setMiniCartOpen(false)}
            aria-label={dict.common.close}
            className="flex size-10 items-center justify-center text-brown-900 transition-colors hover:text-gold-500"
          >
            <X className="size-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-sand-300" aria-hidden />
            <p className="heading-display text-xl">{dict.miniCart.empty}</p>
            <p className="text-sm text-muted-500">{dict.miniCart.emptyDescription}</p>
            <Link href={href("/shop")} onClick={() => setMiniCartOpen(false)} className="btn-primary mt-3">
              {dict.miniCart.continue}
            </Link>
          </div>
        ) : (
          <>
            {remaining !== null && !totals.freeShippingApplied && (
              <p className="border-b border-gold-400/30 bg-gold-400/10 px-6 py-2.5 text-center text-xs text-brown-900" suppressHydrationWarning>
                {format(dict.cart.freeShippingHint, {
                  amount: formatPrice(remaining, { from: EXCHANGE_RATES.base, to: currency, locale }),
                })}
              </p>
            )}

            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-4">
                  <Link
                    href={href(`/product/${line.slug}`)}
                    onClick={() => setMiniCartOpen(false)}
                    className="relative h-24 w-20 shrink-0 overflow-hidden bg-sand-100"
                  >
                    <SmartImage src={line.image} alt={text(line.name)} fill sizes="80px" className="object-cover" accent="#D6C3AA" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={href(`/product/${line.slug}`)}
                          onClick={() => setMiniCartOpen(false)}
                          className="line-clamp-2 text-sm font-medium text-brown-900 hover:text-gold-500"
                        >
                          {text(line.name)}
                        </Link>
                        {line.volume && (
                          <p className="mt-0.5 text-xs text-muted-500">{line.volume}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.key)}
                        aria-label={dict.cart.removeItem}
                        className="text-muted-500 transition-colors hover:text-red-700"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        onChange={(q) => setQuantity(line.productId, line.variationId, q)}
                      />
                      <span className="text-sm font-semibold" suppressHydrationWarning>
                        {formatPrice(line.lineTotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line bg-sand-100/60 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-500">{dict.miniCart.subtotal}</span>
                <span className="font-semibold" suppressHydrationWarning>
                  {formatPrice(totals.subtotal, { from: EXCHANGE_RATES.base, to: currency, locale: "ar" })}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted-500">{dict.cart.shippingCalculated}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link href={href("/cart")} onClick={() => setMiniCartOpen(false)} className="btn-outline justify-center !px-4 text-xs">
                  {dict.miniCart.viewCart}
                </Link>
                <Link href={href("/checkout")} onClick={() => setMiniCartOpen(false)} className="btn-primary justify-center !px-4 text-xs">
                  {dict.miniCart.checkout}
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
