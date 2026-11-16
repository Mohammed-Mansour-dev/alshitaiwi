"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, ShoppingBag, Tag, Loader2 } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useCurrencyStore } from "@/store/currency";
import { useToast } from "@/store/toast";
import {
  buildLines,
  calculateTotals,
  amountToFreeShipping,
} from "@/lib/services/cart.service";
import { findCoupon } from "@/lib/data/coupons";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { SmartImage } from "@/components/ui/smart-image";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { DemoNote } from "@/components/ui/demo-note";

export default function CartPage() {
  return (
    <PageShell>
      <CartInner />
    </PageShell>
  );
}

function CartInner() {
  const { dict, text, format, href, locale } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);
  const { items, setQuantity, removeItem, couponCode, applyCoupon, removeCoupon, couponError } =
    useCartStore();
  const toast = useToast();

  const lines = buildLines(items);
  const totals = calculateTotals({
    lines,
    shippingMethodId: "standard",
    coupon: couponCode ? findCoupon(couponCode) : null,
  });
  const remaining = amountToFreeShipping(totals.subtotal);

  const [couponInput, setCouponInput] = useState("");
  const [applying, setApplying] = useState(false);

  const submitCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    // Local validation (demo) — will be replaced by the Store API later.
    setTimeout(() => {
      const ok = applyCoupon(couponInput, totals.subtotal);
      if (ok) {
        toast(dict.toasts.couponApplied, "success");
        setCouponInput("");
      } else {
        toast(dict.toasts.couponInvalid, "error");
      }
      setApplying(false);
    }, 400);
  };

  if (!lines.length) {
    return (
      <>
        <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.cart.title }]} />
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <ShoppingBag className="size-12 text-sand-300" aria-hidden />
          <h1 className="heading-display text-2xl">{dict.cart.empty}</h1>
          <p className="max-w-sm text-sm text-muted-500">{dict.cart.emptyDescription}</p>
          <Link href={href("/shop")} className="btn-primary mt-2">
            {dict.cart.continueShopping}
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumbs items={[{ label: dict.nav.home, href: "/" }, { label: dict.cart.title }]} />
      <h1 className="heading-display mb-8 mt-6 text-3xl text-brown-900 sm:text-4xl">
        {dict.cart.title}
      </h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        {/* Lines */}
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-4 py-6 sm:gap-6">
                <Link
                  href={href(`/product/${line.slug}`)}
                  className="relative h-32 w-24 shrink-0 overflow-hidden bg-sand-100 sm:h-40 sm:w-32"
                >
                  <SmartImage src={line.image} alt={text(line.name)} fill sizes="128px" className="object-cover" accent="#D6C3AA" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={href(`/product/${line.slug}`)}
                        className="text-sm font-semibold text-brown-900 hover:text-gold-500 sm:text-base"
                      >
                        {text(line.name)}
                      </Link>
                      <p className="mt-1 text-xs text-muted-500">
                        {text(line.brandName)}
                        {line.volume ? ` · ${line.volume}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(line.key);
                        toast(dict.toasts.itemRemoved, "info");
                      }}
                      aria-label={dict.cart.removeItem}
                      className="text-muted-500 transition-colors hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(q) => setQuantity(line.productId, line.variationId, q)}
                    />
                    <div className="text-end">
                      {line.originalUnitPrice !== undefined && (
                        <p className="text-xs text-muted-500 line-through" suppressHydrationWarning>
                          {formatPrice(line.originalUnitPrice * line.quantity, { from: EXCHANGE_RATES.base, to: currency, locale })}
                        </p>
                      )}
                      <p className="font-semibold" suppressHydrationWarning>
                        {formatPrice(line.lineTotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={href("/shop")} className="btn-outline">
              {dict.cart.continueShopping}
            </Link>
            <Link href={href("/checkout")} className="btn-primary">
              {dict.cart.proceedCheckout}
            </Link>
          </div>
          <DemoNote message={dict.cart.demoNote} className="mt-6" />
        </div>

        {/* Summary */}
        <aside className="h-fit border border-line bg-sand-50 p-6 lg:sticky lg:top-40">
          <h2 className="heading-display text-xl">{dict.checkout.orderSummary}</h2>

          {/* Free shipping hint */}
          {remaining !== null && !totals.freeShippingApplied && (
            <p className="mt-4 border border-gold-400/40 bg-gold-400/10 px-3 py-2 text-xs text-brown-900" suppressHydrationWarning>
              {format(dict.cart.freeShippingHint, {
                amount: formatPrice(remaining, { from: EXCHANGE_RATES.base, to: currency, locale }),
              })}
            </p>
          )}

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-500">{dict.cart.subtotal}</dt>
              <dd suppressHydrationWarning>
                {formatPrice(totals.subtotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>

            {totals.discount && totals.discountAmount > 0 && (
              <div className="flex justify-between text-green-800">
                <dt>
                  {dict.cart.discount} ({totals.discount.code})
                </dt>
                <dd suppressHydrationWarning>
                  −{formatPrice(totals.discountAmount, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </dd>
              </div>
            )}

            <div className="flex justify-between">
              <dt className="text-muted-500">{dict.cart.shipping}</dt>
              <dd suppressHydrationWarning>
                {totals.freeShippingApplied
                  ? dict.common.free
                  : formatPrice(totals.shippingFee, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>

            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
              <dt>{dict.cart.grandTotal}</dt>
              <dd suppressHydrationWarning>
                {formatPrice(totals.total, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-[11px] text-muted-500">{dict.cart.shippingNote}</p>

          {/* Coupon */}
          <div className="mt-6 border-t border-line pt-5">
            {couponCode ? (
              <div className="flex items-center justify-between border border-gold-400/50 bg-gold-400/10 px-3 py-2.5">
                <span className="flex items-center gap-2 text-xs text-brown-900">
                  <Tag className="size-3.5 text-gold-500" />
                  {format(dict.cart.coupon.applied, { code: couponCode })}
                </span>
                <button
                  type="button"
                  onClick={() => removeCoupon()}
                  className="text-xs text-red-700 hover:underline"
                >
                  {dict.cart.coupon.remove}
                </button>
              </div>
            ) : (
              <form onSubmit={submitCoupon} className="flex">
                <label htmlFor="coupon" className="sr-only">
                  {dict.cart.coupon.title}
                </label>
                <input
                  id="coupon"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder={dict.cart.coupon.placeholder}
                  className="field-input !bg-white"
                />
                <button type="submit" disabled={applying} className="btn-primary !px-4">
                  {applying ? <Loader2 className="size-4 animate-spin" /> : null}
                  {dict.cart.coupon.apply}
                </button>
              </form>
            )}
            {couponError && (
              <p className="mt-2 text-xs text-red-700">{dict.cart.coupon.invalid}</p>
            )}
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="text-[11px] text-muted-500">{dict.cart.coupon.available}:</span>
              {["WELCOME10", "SHITAIWI15", "OUD5000", "FREESHIP"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCouponInput(code)}
                  className="border border-line px-2 py-0.5 text-[11px] text-brown-900 transition-colors hover:border-gold-400"
                >
                  {dict.cart.coupon.try} {code}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
