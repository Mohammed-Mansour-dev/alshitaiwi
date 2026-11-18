"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Grid2X2, Heart, Home, Search, ShoppingBag, User, UserRound, X } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore, useCartCount } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useAuthStore } from "@/store/auth";
import { useHeaderUiStore } from "@/store/header-ui";
import { CATEGORY_NAV, MEGA_MENUS } from "@/lib/data/navigation";
import { cn } from "@/lib/utils/format";
import { AnnouncementBar, CurrencySwitcher, LanguageSwitcher } from "./announcement-bar";
import { MegaMenu } from "./mega-menu";
import { LogoLink, BrandLogo } from "./brand-logo";
import { searchProducts } from "@/lib/services/search.service";
import { SmartImage } from "@/components/ui/smart-image";
import { Price } from "@/components/ui/price";

/** Responsive site header: utility strip, flexible brand/actions row, and wide-screen category navigation. */
export function Header() {
  const { dict, text, href, locale } = useI18n();
  const router = useRouter();
  const cartCount = useCartCount();
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const user = useAuthStore((s) => s.user);
  const logoVisible = useHeaderUiStore((s) => s.logoVisible);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState("");
  const [suggestions, setSuggestions] = useState<Awaited<ReturnType<typeof searchProducts>>>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Header scroll visibility state
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  const searchExamples = locale === "ar"
    ? ["عطر عود فاخر", "عطور نسائية", "عطر للمناسبات", "عطور رجالية"]
    : ["Luxury oud perfume", "Women's fragrances", "Fragrance for special occasions", "Men's perfumes"];

  // Slide header up on scroll down, slide back down on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show near the top of the page or if an overlay/input is active
      if (currentScrollY < 120 || mobileOpen || searchFocused || openMenuId || query.trim()) {
        setHeaderVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY.current;
      // Ignore tiny scroll jitters
      if (Math.abs(diff) < 8) return;

      setHeaderVisible(diff < 0);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen, searchFocused, openMenuId, query]);

  useEffect(() => {
    if (query || searchFocused) {
      setAnimatedPlaceholder("");
      return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const phrase = searchExamples[phraseIndex];
      if (!deleting) {
        characterIndex += 1;
        setAnimatedPlaceholder(phrase.slice(0, characterIndex));
        if (characterIndex >= phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 1500);
          return;
        }
      } else {
        characterIndex -= 1;
        setAnimatedPlaceholder(phrase.slice(0, characterIndex));
        if (characterIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % searchExamples.length;
        }
      }
      timer = setTimeout(tick, deleting ? 38 : 75);
    };
    timer = setTimeout(tick, 450);
    return () => clearTimeout(timer);
  }, [locale, query, searchFocused]);

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    router.push(`${href("/search")}?q=${encodeURIComponent(value)}`);
    setQuery("");
  };

  useEffect(() => {
    let cancelled = false;
    const term = query.trim();
    const timer = setTimeout(() => {
      (term ? searchProducts(term, 5) : Promise.resolve([])).then((items) => {
        if (!cancelled) setSuggestions(items);
      });
    }, term ? 160 : 0);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [query]);

  const menu = MEGA_MENUS.find((item) => item.navItemId === openMenuId);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-sand-50 shadow-sm transition-transform duration-300 ease-in-out",
          headerVisible ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <AnnouncementBar />

        <div className="border-b border-line">
          <div className="container-lux grid min-h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:min-h-[72px] sm:gap-4">
            <div className="min-w-0 justify-self-start">
              <span data-header-logo className={cn("block transition-opacity duration-300 [&_img]:max-w-[min(34vw,180px)]", logoVisible ? "opacity-100" : "opacity-0")}>
                <LogoLink />
              </span>
            </div>

            <form onSubmit={search} role="search" className="relative flex min-w-0 max-w-xl justify-self-center xl:w-full">
              <div className="flex w-full items-center border max-sm:w-2/3 max-sm:mr-auto border-[#d7bd8c] rounded-2xl bg-white/70 px-2 sm:px-3 focus-within:border-gold-400">
                <Search className="size-4 shrink-0 text-muted-500" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={locale === "ar" ? `جرب ${animatedPlaceholder}` : `try ${animatedPlaceholder}`}
                  aria-label={dict.common.search}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className="min-w-0 flex-1 bg-transparent   text-gold-500 py-2.5 text-xs outline-none sm:px-3 sm:text-sm"
                />
              </div>
              {suggestions.length > 0 && query.trim() && (
                <ul className="absolute inset-x-0 top-full z-70 mt-1 max-h-[min(60vh,24rem)] overflow-y-auto border border-line bg-sand-50 shadow-xl">
                  {suggestions.map((product) => (
                    <li key={product.id}>
                      <Link href={href(`/product/${product.slug}`)} onClick={() => setQuery("")} className="flex items-center gap-3 px-3 py-2 hover:bg-sand-100 sm:px-4">
                        <SmartImage src={product.images[0]} alt="" width={36} height={44} className="h-11 w-9 shrink-0 object-cover" accent="#D6C3AA" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs text-brown-900 sm:text-sm">{text(product.name)}</span>
                          <span className="block truncate text-[10px] text-muted-500">{text(product.fragranceFamily)}</span>
                        </span>
                        <Price amount={product.salePrice ?? product.price} size="sm" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            <div className="hidden shrink-0 items-center justify-self-end xl:flex">
              <Link href={href(user ? "/account" : "/account/login")} aria-label={dict.nav.account} className="flex size-10 items-center justify-center text-brown-900">
                <User className="size-5" />
              </Link>
              <Link href={href("/wishlist")} aria-label={dict.nav.wishlist} className="relative flex size-10 items-center justify-center text-brown-900">
                <Heart className="size-5" />
                {wishlistCount > 0 && <CountBadge>{wishlistCount}</CountBadge>}
              </Link>
              <button type="button" onClick={() => setMiniCartOpen(true)} aria-label={dict.nav.cart} className="relative flex size-10 items-center justify-center text-brown-900">
                <ShoppingBag className="size-5" />
                {cartCount > 0 && <CountBadge>{cartCount}</CountBadge>}
              </button>
            </div>
          </div>
        </div>

        <nav aria-label={dict.nav.categories} className="relative hidden border-b border-brown-800 bg-brown-900 xl:block" onMouseLeave={() => setOpenMenuId(null)}>
          <div className="container-lux overflow-x-auto">
            <ul className="flex min-w-max items-center justify-center gap-1">
              {CATEGORY_NAV.map((item) => (
                <li key={item.id} onMouseEnter={() => setOpenMenuId(item.id)}>
                  <Link href={href(item.href)} aria-expanded={openMenuId === item.id} className={cn("flex items-center gap-1 whitespace-nowrap px-3 py-3 text-[13px] font-medium text-sand-50 hover:text-gold-500 2xl:px-4", openMenuId === item.id && "text-gold-500")}>
                    {text(item.label)}
                    <ChevronDown className={cn("size-3.5 transition-transform", openMenuId === item.id && "rotate-180")} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {menu && <MegaMenu data={menu} open onClose={() => setOpenMenuId(null)} />}
        </nav>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <MobileBottomNav onCategories={() => setMobileOpen(true)} />
    </>
  );
}

function MobileBottomNav({ onCategories }: { onCategories: () => void }) {
  const { dict, href } = useI18n();
  const cartCount = useCartCount();
  const user = useAuthStore((s) => s.user);
  const items: Array<{ label: string; href?: string; onClick?: () => void; icon: typeof Home; count?: number }> = [
    { label: dict.nav.home, href: href("/"), icon: Home },
    { label: dict.nav.categories, onClick: onCategories, icon: Grid2X2 },
    { label: dict.nav.wishlist, href: href("/wishlist"), icon: Heart },
    { label: dict.nav.account, href: href(user ? "/account" : "/account/login"), icon: UserRound },
    { label: dict.nav.cart, href: href("/cart"), icon: ShoppingBag, count: cartCount },
  ];
  return <nav aria-label={dict.nav.menu} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sand-50/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(39,34,31,.08)] xl:hidden"><ul className="mx-auto grid h-16 max-w-xl grid-cols-5 items-center px-1">{items.map(({ label, href: itemHref, onClick, icon: Icon, count }) => <li key={label} className="h-full"><BottomNavItem label={label} href={itemHref} onClick={onClick}><span className="relative"><Icon className="size-5" />{count ? <CountBadge>{count}</CountBadge> : null}</span></BottomNavItem></li>)}</ul></nav>;
}

function BottomNavItem({ children, label, href: itemHref, onClick }: { children: React.ReactNode; label: string; href?: string; onClick?: () => void }) {
  const className = "flex h-full w-full flex-col items-center justify-center gap-1 text-[10px] text-brown-900";
  return itemHref ? <Link href={itemHref} aria-label={label} className={className}>{children}<span>{label}</span></Link> : <button type="button" onClick={onClick} aria-label={label} className={className}>{children}<span>{label}</span></button>;
}

function CountBadge({ children }: { children: number }) {
  return <span suppressHydrationWarning className="absolute end-0 top-0 flex size-4 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-brown-900">{children}</span>;
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dict, text, href } = useI18n();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className={cn("fixed  inset-0 z-[60] xl:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <button type="button" tabIndex={open ? 0 : -1} aria-label={dict.common.close} onClick={onClose} className={cn("absolute inset-0 bg-brown-900/50 backdrop-blur-sm transition-opacity", open ? "opacity-100" : "opacity-0")} />
      <aside role="dialog" aria-modal={open} aria-label={dict.nav.menu} className={cn("absolute inset-s-0 top-0 flex h-full w-[min(20rem,85vw)] flex-col bg-sand-50 shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full")}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <BrandLogo />
          <button type="button" onClick={onClose} aria-label={dict.common.close} className="flex size-10 items-center justify-center"><X className="size-5" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <Link href={href("/search")} onClick={onClose} className="flex items-center gap-2 border border-line px-3 py-2.5 text-sm text-muted-500"><Search className="size-4" />{dict.common.searchPlaceholder}</Link>
          <p className="eyebrow mb-3 mt-6">{dict.nav.categories}</p>
          <ul className="space-y-1">{CATEGORY_NAV.map((item) => <li key={item.id}><Link href={href(item.href)} onClick={onClose} className="flex items-center justify-between py-2 text-sm text-brown-900">{text(item.label)}<ArrowRight className="size-3.5 text-gold-500 rtl:rotate-180" /></Link></li>)}</ul>
          <p className="eyebrow mb-3 mt-6">{dict.footer.quickLinks}</p>
          <ul className="space-y-1">{[
            { label: dict.nav.shop, link: "/shop" }, { label: dict.nav.offers, link: "/offers" }, { label: dict.nav.newArrivals, link: "/new-arrivals" },
            { label: dict.nav.bestSellers, link: "/best-sellers" }, { label: dict.nav.collections, link: "/collections" }, { label: dict.nav.branches, link: "/branches" },
            { label: dict.nav.about, link: "/about" }, { label: dict.nav.contact, link: "/contact" }, { label: dict.nav.faq, link: "/faq" },
          ].map((item) => <li key={item.link}><Link href={href(item.link)} onClick={onClose} className="block py-2 text-sm text-brown-900">{item.label}</Link></li>)}</ul>
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-4"><LanguageSwitcher /><CurrencySwitcher /></div>
        </div>
        <div className="shrink-0 space-y-2 border-t border-line p-4">
          {user ? <><Link href={href("/account")} onClick={onClose} className="btn-primary w-full">{dict.nav.account}</Link><button type="button" onClick={() => { logout(); onClose(); }} className="btn-ghost w-full">{dict.nav.logout}</button></> : <><Link href={href("/account/login")} onClick={onClose} className="btn-primary w-full">{dict.nav.login}</Link><Link href={href("/account/register")} onClick={onClose} className="btn-outline w-full">{dict.nav.register}</Link></>}
        </div>
      </aside>
    </div>
  );
}