"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore, useCartCount } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useAuthStore } from "@/store/auth";
import { useHeaderUiStore } from "@/store/header-ui";
import { CATEGORY_NAV, MEGA_MENUS } from "@/lib/data/navigation";
import { searchProducts } from "@/lib/services/search.service";
import { cn } from "@/lib/utils/format";
import { AnnouncementBar } from "./announcement-bar";
import { MegaMenu } from "./mega-menu";
import { LogoLink, BrandLogo } from "./brand-logo";
import { SmartImage } from "@/components/ui/smart-image";
import { Price } from "@/components/ui/price";

/**
 * Fixed multi-layer header:
 * announcement bar → main bar (logo/search/actions) → category bar + mega menu.
 * Slides away on scroll-down and returns on scroll-up.
 */
export function Header() {
  const { dict, text, href } = useI18n();
  const router = useRouter();

  const cartCount = useCartCount();
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const user = useAuthStore((s) => s.user);
  const logoVisible = useHeaderUiStore((s) => s.logoVisible);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Awaited<ReturnType<typeof searchProducts>>>([]);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Scroll behaviour: hide on scroll down, show on scroll up, solid past top. */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 320 && y > lastY && !mobileOpen);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  /* Close overlays whenever an internal link is clicked or history
     navigation happens. Uses events instead of usePathname so the header
     contains no URL data and stays inside the prerendered shell. */
  useEffect(() => {
    const close = () => {
      setMobileOpen(false);
      setOpenMenuId(null);
      setSearchOpen(false);
    };
    const onClickCapture = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href]");
      const hrefAttr = anchor?.getAttribute("href");
      if (hrefAttr && !hrefAttr.startsWith("http")) close();
    };
    document.addEventListener("click", onClickCapture, true);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", close);
    };
  }, []);

  /* Instant suggestions (debounced; empty query clears asynchronously). */
  useEffect(() => {
    const q = searchQuery.trim();
    let cancelled = false;
    const t = setTimeout(() => {
      const result = q ? searchProducts(q, 5) : Promise.resolve([]);
      result.then((items) => {
        if (!cancelled) setSuggestions(items);
      });
    }, q ? 180 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [searchQuery]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`${href("/search")}?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const navItem = (activeId: string | null) => ({
    onMouseEnter: () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      setOpenMenuId(activeId);
    },
  });

  const closeMenuSoon = () => {
    hoverTimer.current = setTimeout(() => setOpenMenuId(null), 180);
  };

  const menu = openMenuId ? MEGA_MENUS.find((m) => m.navItemId === openMenuId) : undefined;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-lux)]",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
      onMouseLeave={closeMenuSoon}
    >
      <AnnouncementBar />

      {/* Main bar */}
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled ? "border-line bg-sand-50/95 backdrop-blur-md" : "border-transparent bg-sand-100/80 backdrop-blur-sm",
        )}
      >
        <div className="container-lux flex h-16 items-center justify-between gap-2 sm:gap-4 xl:h-[72px]">
          {/* Logo (desktop) */}
          <div className="hidden shrink-0 xl:block" data-header-logo>
            <span
              className={cn(
                "inline-block transition-opacity duration-300",
                logoVisible ? "opacity-100" : "opacity-0",
              )}
            >
              <LogoLink />
            </span>
          </div>

          {/* Mobile: menu button + logo */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dict.nav.menu}
              aria-expanded={mobileOpen}
              className="flex size-10 items-center justify-center text-brown-900"
            >
              <Menu className="size-5" />
            </button>
            <span className="min-w-0 [&_img]:max-w-[min(42vw,180px)]"><LogoLink /></span>
          </div>

          {/* Search (desktop) */}
          <div className="relative hidden min-w-0 max-w-md flex-1 xl:block">
            <form onSubmit={submitSearch} role="search">
              <div className="flex items-center border border-line bg-sand-50 px-4 transition-colors focus-within:border-gold-400">
                <Search className="size-4 shrink-0 text-muted-500" aria-hidden />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                  placeholder={dict.common.searchPlaceholder}
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-brown-900 placeholder:text-muted-500/60 focus:outline-none"
                  aria-label={dict.common.search}
                />
              </div>
            </form>
            {searchOpen && suggestions.length > 0 && (
              <ul className="absolute inset-x-0 top-full z-50 mt-1 border border-line bg-sand-50 shadow-lg">
                {suggestions.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={href(`/product/${p.slug}`)}
                      className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-sand-100"
                    >
                      <SmartImage
                        src={p.images[0]}
                        alt=""
                        width={40}
                        height={52}
                        className="h-[52px] w-10 shrink-0 object-cover"
                        accent="#D6C3AA"
                      />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm text-brown-900">{text(p.name)}</span>
                        <span className="text-[11px] text-muted-500">{text(p.fragranceFamily)}</span>
                      </span>
                      <Price amount={p.salePrice ?? p.price} size="sm" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={dict.common.search}
              className="flex size-10 shrink-0 items-center justify-center text-brown-900 transition-colors hover:text-gold-500 xl:hidden"
            >
              <Search className="size-5" />
            </button>

            <Link
              href={href(user ? "/account" : "/account/login")}
              aria-label={dict.nav.account}
              className="hidden size-10 shrink-0 items-center justify-center text-brown-900 transition-colors hover:text-gold-500 sm:flex"
            >
              <User className="size-5" />
            </Link>

            <Link
              href={href("/wishlist")}
              aria-label={dict.nav.wishlist}
              className="relative flex size-10 items-center justify-center text-brown-900 transition-colors hover:text-gold-500"
            >
              <Heart className="size-5" />
              {wishlistCount > 0 && (
                <span
                  suppressHydrationWarning
                  className="absolute -end-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-brown-900"
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMiniCartOpen(true)}
              aria-label={dict.nav.cart}
              className="relative flex size-10 items-center justify-center text-brown-900 transition-colors hover:text-gold-500"
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span
                  suppressHydrationWarning
                  className="absolute -end-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-brown-900 text-[9px] font-bold text-sand-50"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search row */}
        {searchOpen && (
          <div className="border-t border-line bg-sand-50 px-4 py-3 xl:hidden">
            <form onSubmit={submitSearch} role="search">
              <div className="flex items-center border border-line bg-sand-100 px-3">
                <Search className="size-4 text-muted-500" aria-hidden />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.common.searchPlaceholder}
                  className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
                  aria-label={dict.common.search}
                />
              </div>
            </form>
            {suggestions.length > 0 && (
              <ul className="mt-2 space-y-1">
                {suggestions.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={href(`/product/${p.slug}`)}
                      className="block px-2 py-2 text-sm text-brown-900 hover:text-gold-500"
                    >
                      {text(p.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Category navigation + mega menu (desktop) */}
      <nav
        aria-label={dict.nav.categories}
        className={cn(
          "hidden border-b border-line bg-sand-50/95 backdrop-blur-md transition-colors duration-300 xl:block",
          scrolled ? "shadow-sm" : "",
        )}
      >
        <div className="container-lux">
          <ul className="flex items-center justify-center gap-1">
            {CATEGORY_NAV.map((item) => (
              <li key={item.id} {...navItem(item.id)}>
                <Link
                  href={href(item.href)}
                  aria-expanded={openMenuId === item.id}
                  className={cn(
                    "flex items-center gap-1 px-4 py-3 text-[13px] font-medium text-brown-900 transition-colors hover:text-gold-500",
                    openMenuId === item.id && "text-gold-500",
                  )}
                >
                  {text(item.label)}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-300",
                      openMenuId === item.id && "rotate-180",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {menu && (
          <MegaMenu
            data={menu}
            open={openMenuId === menu.navItemId}
            onClose={() => setOpenMenuId(null)}
          />
        )}
      </nav>

      {/* Mobile drawer */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dict, text, href } = useI18n();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div
      className={cn(
        "fixed inset-0 z-60 xl:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-brown-900/50 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        className={cn(
          "absolute start-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-sand-50 shadow-2xl transition-transform duration-400 ease-[var(--ease-lux)]",
          open ? "translate-x-0" : "rtl:-translate-x-full ltr:-translate-x-full",
        )}
        role="dialog"
        aria-modal={open}
        aria-label={dict.nav.menu}
      >
        <div className="flex items-center justify-between border-b border-line p-4">
          <BrandLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.common.close}
            className="flex size-10 items-center justify-center text-brown-900"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {/* Search */}
          <Link
            href={href("/search")}
            onClick={onClose}
            className="flex items-center gap-2 border border-line bg-sand-100 px-3 py-2.5 text-sm text-muted-500"
          >
            <Search className="size-4" />
            {dict.common.searchPlaceholder}
          </Link>

          <p className="eyebrow mt-6 mb-3">{dict.nav.categories}</p>
          <ul className="space-y-1">
            {CATEGORY_NAV.map((item) => (
              <li key={item.id}>
                <Link
                  href={href(item.href)}
                  onClick={onClose}
                  className="flex items-center justify-between py-2 text-sm text-brown-900"
                >
                  {text(item.label)}
                  <ArrowRight className="size-3.5 text-gold-500 rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="eyebrow mt-6 mb-3">{dict.footer.quickLinks}</p>
          <ul className="space-y-1">
            {[
              { label: dict.nav.shop, link: "/shop" },
              { label: dict.nav.offers, link: "/offers" },
              { label: dict.nav.newArrivals, link: "/new-arrivals" },
              { label: dict.nav.bestSellers, link: "/best-sellers" },
              { label: dict.nav.collections, link: "/collections" },
              { label: dict.nav.branches, link: "/branches" },
              { label: dict.nav.about, link: "/about" },
              { label: dict.nav.contact, link: "/contact" },
              { label: dict.nav.faq, link: "/faq" },
            ].map((item) => (
              <li key={item.link}>
                <Link
                  href={href(item.link)}
                  onClick={onClose}
                  className="block py-2 text-sm text-brown-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-4">
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <CurrencySwitcher />
            </div>
          </div>
        </div>

        <div className="border-t border-line p-4">
          {user ? (
            <div className="space-y-2">
              <Link href={href("/account")} onClick={onClose} className="btn-primary w-full">
                {dict.nav.account}
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="btn-ghost w-full"
              >
                {dict.nav.logout}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <Link href={href("/account/login")} onClick={onClose} className="btn-primary w-full">
                {dict.nav.login}
              </Link>
              <Link href={href("/account/register")} onClick={onClose} className="btn-outline w-full">
                {dict.nav.register}
              </Link>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

/* Re-exported switchers reused inside the drawer. */
import { LanguageSwitcher, CurrencySwitcher } from "./announcement-bar";

