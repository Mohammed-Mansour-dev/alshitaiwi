"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useOrderStore } from "@/store/orders";
import { AccountGuard, AccountNav } from "@/components/account/account-nav";
import { OrderRow } from "@/components/account/order-rows";
import { PageShell } from "@/components/layout/page-shell";

export default function OrdersPage() {
  return (
    <PageShell>
      <AccountGuard>
        <OrdersInner />
      </AccountGuard>
    </PageShell>
  );
}

function OrdersInner() {
  const { dict, href } = useI18n();
  const s = dict.account.orders;
  const orders = useOrderStore((st) => st.orders);

  return (
    <>
      <header className="mb-8">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">{s.title}</h1>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit border border-line bg-sand-50 lg:sticky lg:top-40">
          <AccountNav />
        </aside>

        {orders.length ? (
          <ul className="space-y-3">
            {orders.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </ul>
        ) : (
          <div className="border border-dashed border-line p-10 text-center">
            <Package className="mx-auto size-8 text-sand-300" aria-hidden />
            <p className="mt-3 text-sm font-medium text-brown-900">{s.empty}</p>
            <p className="mt-1 text-xs text-muted-500">{s.emptyDescription}</p>
            <Link href={href("/shop")} className="btn-primary mt-5">
              {dict.cart.continueShopping}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
