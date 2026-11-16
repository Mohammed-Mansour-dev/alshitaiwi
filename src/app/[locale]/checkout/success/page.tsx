"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Check, PackageOpen } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useOrderStore } from "@/store/orders";
import { useCurrencyStore } from "@/store/currency";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { PageShell } from "@/components/layout/page-shell";
import { DemoNote } from "@/components/ui/demo-note";

export default function OrderConfirmationPage() {
  return (
    <PageShell>
      <Suspense>
        <ConfirmationInner />
      </Suspense>
    </PageShell>
  );
}

function ConfirmationInner() {
  const { dict, text, href, locale } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);
  const orders = useOrderStore((s) => s.orders);
  const [copied, setCopied] = useState(false);

  const orderNumber = useSearchParams().get("order");
  const order = orders.find((o) => o.number === orderNumber);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-16 text-center">
      <CheckCircle2 className="size-16 text-green-700" aria-hidden />
      <h1 className="heading-display mt-6 text-3xl text-brown-900 sm:text-4xl">
        {dict.confirmation.title}
      </h1>
      <p className="mt-4 text-sm leading-7 text-muted-500">
        {dict.confirmation.description}
      </p>

      <DemoNote message={dict.checkout.paymentDemoNote} className="mt-4 justify-center" />

      {order && (
        <div className="mt-8 w-full border border-line bg-sand-50 p-6 text-start">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted-500">{dict.confirmation.orderNumber}</p>
              <p className="mt-1 flex items-center gap-2 text-lg font-bold tracking-wide text-brown-900" dir="ltr">
                {order.number}
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(order.number);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  aria-label={dict.confirmation.copyNumber}
                  className="text-muted-500 transition-colors hover:text-gold-500"
                >
                  {copied ? <Check className="size-4 text-green-700" /> : <Copy className="size-4" />}
                </button>
              </p>
            </div>
            <div className="text-end">
              <p className="text-xs text-muted-500">{dict.confirmation.orderTotal}</p>
              <p className="mt-1 text-lg font-bold text-brown-900" suppressHydrationWarning>
                {formatPrice(order.totals.total, { from: EXCHANGE_RATES.base, to: currency, locale })}
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-muted-500">
            {order.lines.map((line) => (
              <li key={line.key} className="flex justify-between">
                <span>
                  {text(line.name)} × {line.quantity}
                </span>
                <span suppressHydrationWarning>
                  {formatPrice(line.lineTotal, { from: EXCHANGE_RATES.base, to: currency, locale })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href("/account/orders")} className="btn-primary">
          <PackageOpen className="size-4" />
          {dict.confirmation.viewOrders}
        </Link>
        <Link href={href("/shop")} className="btn-outline">
          {dict.confirmation.continueShopping}
        </Link>
      </div>
    </div>
  );
}
