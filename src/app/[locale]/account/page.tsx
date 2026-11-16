"use client";

import Link from "next/link";
import { User, Package, MapPin, Heart, Info } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useOrderStore } from "@/store/orders";
import { AccountGuard, AccountNav } from "@/components/account/account-nav";
import { OrderRow } from "@/components/account/order-rows";
import { PageShell } from "@/components/layout/page-shell";

export default function AccountDashboardPage() {
  return (
   <main className=" min-h-screen flex justify-center items-center" >
    <PageShell>
      <AccountGuard>
        <DashboardInner />
      </AccountGuard>
    </PageShell>
   </main>
  );
}

function DashboardInner() {
  const { dict, format, href } = useI18n();
  const user = useAuthStore((s) => s.user);
  const orders = useOrderStore((s) => s.orders);

  if (!user) return null;

  const s = dict.account.dashboard;

  return (
    <>
      <header className="mb-8 ">
        <h1 className="heading-display text-3xl text-brown-900 sm:text-4xl">
          {format(s.greeting, { name: user.name })}
        </h1>
        <p className="mt-2 text-sm text-muted-500">{s.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit border border-line bg-sand-50 lg:sticky lg:top-40">
          <AccountNav />
        </aside>

        <div className="space-y-8">
          {/* Quick links */}
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              {s.quickLinks}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: dict.nav.myOrders, link: "/account/orders", icon: Package },
                { label: dict.nav.myAddresses, link: "/account/addresses", icon: MapPin },
                { label: dict.nav.profile, link: "/account/profile", icon: User },
                { label: dict.nav.wishlist, link: "/wishlist", icon: Heart },
              ].map((item) => (
                <Link
                  key={item.link}
                  href={href(item.link)}
                  className="flex flex-col items-center gap-2 border border-line bg-sand-50 p-5 text-center text-xs font-medium text-brown-900 transition-colors hover:border-gold-400 hover:text-gold-500"
                >
                  <item.icon className="size-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </section>

          {/* Account info */}
          <section className="border border-line bg-sand-50 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
              {s.accountInfo}
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-muted-500">{dict.common.name}</dt>
                <dd className="mt-1 font-medium text-brown-900">{user.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-500">{dict.common.email}</dt>
                <dd className="mt-1 font-medium text-brown-900" dir="ltr">{user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-500">{dict.common.phone}</dt>
                <dd className="mt-1 font-medium text-brown-900" dir="ltr">{user.phone || "—"}</dd>
              </div>
            </dl>
          </section>

          {/* Recent orders */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
                {s.recentOrders}
              </h2>
              {orders.length > 0 && (
                <Link href={href("/account/orders")} className="text-xs text-gold-500 hover:underline">
                  {s.viewAllOrders}
                </Link>
              )}
            </div>
            {orders.length ? (
              <ul className="space-y-3">
                {orders.slice(0, 3).map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </ul>
            ) : (
              <div className="border border-dashed border-line p-8 text-center">
                <Package className="mx-auto size-8 text-sand-300" aria-hidden />
                <p className="mt-3 text-sm text-muted-500">{s.noOrders}</p>
                <Link href={href("/shop")} className="btn-primary mt-4">
                  {dict.cart.continueShopping}
                </Link>
              </div>
            )}
          </section>

          <div className="flex items-start gap-2 text-xs text-muted-500">
            <Info className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
            {s.demoNote}
          </div>
        </div>
      </div>
    </>
  );
}
