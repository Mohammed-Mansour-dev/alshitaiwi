"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Package, MapPin, LogOut } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useAuthStore } from "@/store/auth";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/utils/format";

/** Sidebar navigation shared by all account pages. */
export function AccountNav() {
  const { dict, href } = useI18n();
  const pathname = usePathname();
  const logout = useAuthStore((s) => s.logout);
  const toast = useToast();

  const items = [
    { label: dict.nav.dashboard, link: "/account", icon: User },
    { label: dict.nav.profile, link: "/account/profile", icon: User },
    { label: dict.nav.myOrders, link: "/account/orders", icon: Package },
    { label: dict.nav.myAddresses, link: "/account/addresses", icon: MapPin },
  ];

  return (
    <nav aria-label={dict.nav.account} className="space-y-1">
      {items.map((item) => {
        const active = pathname === href(item.link);
        return (
          <Link
            key={item.link}
            href={href(item.link)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 px-4 py-3 text-sm transition-colors",
              active
                ? "bg-brown-900 text-sand-50"
                : "text-brown-900 hover:bg-sand-100 hover:text-gold-500",
            )}
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={() => {
          logout();
          toast(dict.account.logoutConfirm, "info");
        }}
        className="flex w-full items-center gap-3 px-4 py-3 text-start text-sm text-red-700 transition-colors hover:bg-red-50"
      >
        <LogOut className="size-4" />
        {dict.nav.logout}
      </button>
    </nav>
  );
}

/**
 * Guard for protected account pages: shows a login prompt when no mock
 * session exists, otherwise renders children.
 */
export function AccountGuard({ children }: { children: ReactNode }) {
  const { dict, href } = useI18n();
  const user = useAuthStore((s) => s.user);

  if (!user) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <User className="size-10 text-sand-300" aria-hidden />
        <p className="heading-display text-xl">{dict.account.notLoggedIn}</p>
        <p className="text-sm text-muted-500">{dict.account.loginPrompt}</p>
        <Link href={href("/account/login")} className="btn-primary">
          {dict.account.loginLink}
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
