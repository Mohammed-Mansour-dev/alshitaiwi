"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Package, MapPin, CreditCard, Truck, GitCommitHorizontal } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useOrderStore } from "@/store/orders";
import { useCurrencyStore } from "@/store/currency";
import { getDeliveryMethodName, getPaymentMethodName } from "@/lib/services/checkout.service";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/format";
import { AccountGuard, AccountNav } from "@/components/account/account-nav";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/account/order-rows";
import { PageShell } from "@/components/layout/page-shell";
import { SmartImage } from "@/components/ui/smart-image";
import { DemoNote } from "@/components/ui/demo-note";
import { cn } from "@/lib/utils/format";

export function OrderDetailsClient() {
  return (
    <PageShell>
      {/* useParams is runtime data — the details stream inside Suspense. */}
      <Suspense>
        <AccountGuard>
          <OrderDetailsInner />
        </AccountGuard>
      </Suspense>
    </PageShell>
  );
}

function OrderDetailsInner() {
  const { dict, text, href, locale } = useI18n();
  const params = useParams<{ id: string }>();
  const currency = useCurrencyStore((st) => st.currency);
  const getById = useOrderStore((st) => st.getById);

  const order = getById(params.id);

  if (!order) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Package className="size-10 text-sand-300" aria-hidden />
        <p className="heading-display text-xl">{dict.account.orders.notFound}</p>
        <Link href={href("/account/orders")} className="btn-outline mt-2">
          {dict.account.orders.backToOrders}
        </Link>
      </div>
    );
  }

  const s = dict.account.orders;
  const delivery = getDeliveryMethodName(order.deliveryMethodId);
  const payment = getPaymentMethodName(order.paymentMethodId);

  return (
    <>
      <AccountNav />

      <header className="mb-8">
        <Link
          href={href("/account/orders")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-500 transition-colors hover:text-gold-500"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" />
          {s.backToOrders}
        </Link>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{s.details}</h1>
            <p className="mt-2 text-sm text-muted-500" dir="ltr">
              {order.number}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <OrderStatusBadge order={order} />
            <PaymentStatusBadge order={order} />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column: items + timeline */}
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-line bg-sand-50 p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brown-900">
              {s.products}
            </h2>
            <ul className="divide-y divide-line">
              {order.lines.map((line) => (
                <li key={line.key} className="flex items-center gap-4 py-4">
                  <Link
                    href={href(`/product/${line.slug}`)}
                    className="relative h-16 w-14 shrink-0 overflow-hidden bg-sand-100"
                  >
                    <SmartImage src={line.image} alt={text(line.name)} fill sizes="56px" className="object-cover" accent="#D6C3AA" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={href(`/product/${line.slug}`)} className="text-sm font-semibold text-brown-900 hover:text-gold-500">
                      {text(line.name)}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-500">
                      {line.volume ? `${line.volume} · ` : ""}× {line.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-brown-900" suppressHydrationWarning>
                    {formatPrice(line.lineTotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                  </p>
                </li>
              ))}
            </ul>

            {/* Totals summary */}
            <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-muted-500">
                <span>{dict.cart.subtotal}</span>
                <span suppressHydrationWarning>
                  {formatPrice(order.totals.subtotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </span>
              </div>
              {order.totals.discountAmount > 0 && order.totals.discount && (
                <div className="flex justify-between text-green-700">
                  <span>
                    {dict.cart.discount} ({order.totals.discount.code})
                  </span>
                  <span suppressHydrationWarning>
                    −{formatPrice(order.totals.discountAmount, { from: EXCHANGE_RATES.base, to: currency, locale })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-muted-500">
                <span>{dict.cart.shipping}</span>
                <span suppressHydrationWarning>
                  {order.totals.shippingFee === 0
                    ? dict.cart.freeShippingApplied
                    : formatPrice(order.totals.shippingFee, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-base font-bold text-brown-900">
                <span>{s.total}</span>
                <span suppressHydrationWarning>
                  {formatPrice(order.totals.total, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </span>
              </div>
            </div>
          </section>

          {/* Order timeline */}
          <section className="border border-line bg-sand-50 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brown-900">
              <GitCommitHorizontal className="size-3.5 text-gold-500" />
              {s.timeline}
            </h2>
            <ol className="space-y-3">
              {order.timeline.map((event, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1 size-2.5 shrink-0 rounded-full border",
                      event.done ? "border-gold-500 bg-gold-500" : "border-line bg-sand-100",
                    )}
                  />
                  <div>
                    <p className={cn("text-sm", event.done ? "font-semibold text-brown-900" : "text-muted-500")}>
                      {text(event.label)}
                    </p>
                    {event.date && (
                      <p className="mt-0.5 text-xs text-muted-500">{formatDate(event.date, locale)}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-muted-500">{s.trackingPlaceholder}</p>
          </section>
        </div>

        {/* Side column: address + methods */}
        <div className="space-y-6">
          <section className="border border-line bg-sand-50 p-5">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brown-900">
              <MapPin className="size-3.5 text-gold-500" />
              {s.shippingAddress}
            </h2>
            <p className="text-sm font-semibold text-brown-900">{order.address.fullName}</p>
            <p className="mt-1 text-sm text-muted-500" dir="ltr">
              {order.address.phone}
            </p>
            <p className="mt-2 text-sm text-muted-500">
              {order.address.country} — {order.address.city}، {order.address.district}
              <br />
              {order.address.street}، {order.address.building}
            </p>
          </section>

          <section className="border border-line bg-sand-50 p-5">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brown-900">
              <Truck className="size-3.5 text-gold-500" />
              {s.deliveryMethod}
            </h2>
            <p className="text-sm text-brown-900">{text(delivery ?? undefined)}</p>
          </section>

          <section className="border border-line bg-sand-50 p-5">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brown-900">
              <CreditCard className="size-3.5 text-gold-500" />
              {s.paymentMethod}
            </h2>
            <p className="text-sm text-brown-900">{text(payment ?? undefined)}</p>
          </section>
        </div>
      </div>

      <DemoNote message={dict.common.demoNote} className="mt-10 justify-center" />
    </>
  );
}
