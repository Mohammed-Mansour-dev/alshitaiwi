"use client";

import Link from "next/link";
import type { Order } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useCurrencyStore } from "@/store/currency";
import { formatPrice, EXCHANGE_RATES } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils/format";

export function OrderStatusBadge({ order }: { order: Order }) {
  const { dict } = useI18n();
  const statusKey =
    order.status as keyof typeof dict.orderStatuses;
  const tone: Record<string, string> = {
    pending: "bg-sand-200 text-brown-900",
    processing: "bg-gold-400/20 text-gold-500",
    shipped: "bg-blue-900/10 text-blue-900",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return (
    <span className={cn("inline-block px-2.5 py-1 text-[11px] font-semibold", tone[order.status])}>
      {dict.orderStatuses[statusKey]}
    </span>
  );
}

export function PaymentStatusBadge({ order }: { order: Order }) {
  const { dict } = useI18n();
  const key = order.paymentStatus as keyof typeof dict.paymentStatuses;
  return (
    <span className="inline-block bg-sand-100 px-2.5 py-1 text-[11px] text-muted-500">
      {dict.paymentStatuses[key]}
    </span>
  );
}

/** Compact order row used in the dashboard and orders list. */
export function OrderRow({ order }: { order: Order }) {
  const { dict, href, locale, format } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);

  return (
    <li className="flex flex-col gap-3 border border-line bg-sand-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-brown-900" dir="ltr">
          {order.number}
        </p>
        <p className="mt-1 text-xs text-muted-500">{formatDate(order.createdAt, locale)}</p>
      </div>
      <div className="flex items-center gap-3">
        <OrderStatusBadge order={order} />
        <PaymentStatusBadge order={order} />
        <span className="font-semibold" suppressHydrationWarning>
          {formatPrice(order.totals.total, { from: EXCHANGE_RATES.base, to: currency, locale })}
        </span>
      </div>
      <Link
        href={href(`/account/orders/${order.id}`)}
        className="btn-outline !px-4 !py-2 text-xs"
      >
        {format("{{view}}", { view: dict.account.orders.view })}
      </Link>
    </li>
  );
}
