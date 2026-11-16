"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, Search, Loader2 } from "lucide-react";
import type { Product, ProductSort } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { CATEGORIES } from "@/lib/data/categories";
import { BRANDS } from "@/lib/data/brands";
import { sortBy, matchesFilters, matchesSearch } from "@/lib/services/product-lookup";
import { effectivePrice } from "@/types";
import { useCurrencyStore } from "@/store/currency";
import { EXCHANGE_RATES, formatPrice } from "@/lib/utils/currency";
import { ProductGrid } from "./product-grid";
import { cn } from "@/lib/utils/format";
import { useGsapContext } from "@/components/animations/motion";
import gsap from "gsap";

interface ShopClientProps {
  products: Product[];
  initialSearch?: string;
  initialCategoryIds?: string[];
  lockCategory?: boolean;
  title: string;
}

type GenderFilter = "men" | "women" | "unisex";

/**
 * Shop grid + filter sidebar (client-side filtering over the demo catalogue;
 * mirrors how a WooCommerce Store API query will behave later).
 */
export function ShopClient({
  products,
  initialSearch = "",
  initialCategoryIds = [],
  lockCategory = false,
  title,
}: ShopClientProps) {
  const { dict, text, format, locale } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);
  const fx = dict.shop.filters;

  const [search, setSearch] = useState(initialSearch);
  const [categoryIds, setCategoryIds] = useState<string[]>(initialCategoryIds);
  const [brandIds, setBrandIds] = useState<string[]>([]);
  const [genders, setGenders] = useState<GenderFilter[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState<ProductSort>("newest");
  const [visible, setVisible] = useState(12);
  const [loadingMore, setLoadingMore] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const priceCap = useMemo(() => {
    const prices = products.map((p) => effectivePrice(p));
    return prices.length ? Math.max(...prices) : 100000;
  }, [products]);

  const filtered = useMemo(() => {
    const term = search.trim();
    let items = products.filter(
      (p) => matchesSearch(p, term, locale) || (term.trim() && matchesSearch(p, term, "en")),
    );
    items = items.filter((p) =>
      matchesFilters(p, {
        categoryIds: lockCategory ? [] : categoryIds,
        brandIds,
        genders,
        maxPrice: maxPrice ?? undefined,
        inStockOnly,
        onSaleOnly,
      }),
    );
    return sortBy(items, sort);
  }, [products, search, locale, categoryIds, brandIds, genders, maxPrice, inStockOnly, onSaleOnly, sort, lockCategory]);

  /* Animate grid entrance on filter change. */
  const gridScope = useGsapContext(() => {
    gsap.fromTo(
      "[data-reveal]",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "all" },
    );
  }, [filtered.length, sort, search, categoryIds, brandIds, genders, maxPrice, inStockOnly, onSaleOnly]);

  const shown = filtered.slice(0, visible);

  const loadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisible((v) => v + 12);
      setLoadingMore(false);
    }, 350);
  };

  const toggle = <T,>(list: T[], value: T, setter: (v: T[]) => void) =>
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const activeFilters: string[] = [];
  if (!lockCategory && categoryIds.length)
    activeFilters.push(
      ...categoryIds.map((id) => text(CATEGORIES.find((c) => c.id === id)?.name)),
    );
  if (brandIds.length)
    activeFilters.push(...brandIds.map((id) => text(BRANDS.find((b) => b.id === id)?.name)));
  if (genders.length) activeFilters.push(...genders.map((g) => fx[`gender${g.charAt(0).toUpperCase()}${g.slice(1)}` as "genderMen"]));
  if (maxPrice) activeFilters.push(`≤ ${formatPrice(maxPrice, { from: EXCHANGE_RATES.base, to: currency, locale })}`);
  if (inStockOnly) activeFilters.push(fx.inStockOnly);
  if (onSaleOnly) activeFilters.push(fx.onSaleOnly);
  if (search.trim()) activeFilters.push(`"${search.trim()}"`);

  const clearAll = () => {
    if (!lockCategory) setCategoryIds([]);
    setBrandIds([]);
    setGenders([]);
    setMaxPrice(null);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSearch("");
  };

  const FiltersPanel = (
    <div className="space-y-7">
      {/* Search */}
      <div>
        <label htmlFor="shop-search" className="field-label">
          {dict.common.search}
        </label>
        <div className="flex items-center border border-line bg-sand-50 px-3 focus-within:border-gold-400">
          <Search className="size-4 text-muted-500" aria-hidden />
          <input
            id="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.common.searchPlaceholder}
            className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      {!lockCategory && (
        <fieldset>
          <legend className="field-label">{fx.category}</legend>
          <ul className="space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brown-900">
                  <input
                    type="checkbox"
                    checked={categoryIds.includes(c.id)}
                    onChange={() => toggle(categoryIds, c.id, setCategoryIds)}
                    className="size-4 accent-[#B89A63]"
                  />
                  {text(c.name)}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      {/* Brands */}
      <fieldset>
        <legend className="field-label">{fx.brand}</legend>
        <ul className="space-y-2">
          {BRANDS.map((b) => (
            <li key={b.id}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brown-900">
                <input
                  type="checkbox"
                  checked={brandIds.includes(b.id)}
                  onChange={() => toggle(brandIds, b.id, setBrandIds)}
                  className="size-4 accent-[#B89A63]"
                />
                {text(b.name)}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* Gender */}
      <fieldset>
        <legend className="field-label">{fx.gender}</legend>
        <ul className="space-y-2">
          {(["men", "women", "unisex"] as GenderFilter[]).map((g) => (
            <li key={g}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brown-900">
                <input
                  type="checkbox"
                  checked={genders.includes(g)}
                  onChange={() => toggle(genders, g, setGenders)}
                  className="size-4 accent-[#B89A63]"
                />
                {fx[g === "men" ? "genderMen" : g === "women" ? "genderWomen" : "genderUnisex"]}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* Price */}
      <fieldset>
        <legend className="field-label">
          {fx.maxPrice}{" "}
          {maxPrice && (
            <span suppressHydrationWarning>
              (≤ {formatPrice(maxPrice, { from: EXCHANGE_RATES.base, to: currency, locale })})
            </span>
          )}
        </legend>
        <input
          type="range"
          min={5000}
          max={priceCap}
          step={1000}
          value={maxPrice ?? priceCap}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#B89A63]"
          aria-label={fx.maxPrice}
        />
        <div className="mt-1 flex justify-between text-[11px] text-muted-500" suppressHydrationWarning>
          <span>{formatPrice(5000, { from: EXCHANGE_RATES.base, to: currency, locale })}</span>
          <span>{formatPrice(priceCap, { from: EXCHANGE_RATES.base, to: currency, locale })}</span>
        </div>
      </fieldset>

      {/* Availability */}
      <fieldset>
        <legend className="field-label">{fx.availability}</legend>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brown-900">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="size-4 accent-[#B89A63]"
          />
          {fx.inStockOnly}
        </label>
        <label className="mt-2 flex cursor-pointer items-center gap-2.5 text-sm text-brown-900">
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="size-4 accent-[#B89A63]"
          />
          {fx.onSaleOnly}
        </label>
      </fieldset>

      {activeFilters.length > 0 && (
        <button type="button" onClick={clearAll} className="btn-ghost w-full border border-line">
          {dict.shop.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-brown-900">
          {fx.title}
        </h2>
        {FiltersPanel}
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="text-sm text-muted-500">
            {format(dict.shop.resultsCount, { count: filtered.length })}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="btn-outline !px-4 !py-2 text-xs lg:hidden"
            >
              <SlidersHorizontal className="size-4" />
              {fx.open}
            </button>
            <label className="flex items-center gap-2 text-xs text-muted-500">
              {dict.shop.sort.label}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as ProductSort)}
                className="border border-line bg-sand-50 px-2 py-1.5 text-xs text-brown-900 focus:border-gold-400 focus:outline-none"
                aria-label={dict.shop.sort.label}
              >
                <option value="newest">{dict.shop.sort.newest}</option>
                <option value="price-asc">{dict.shop.sort.priceAsc}</option>
                <option value="price-desc">{dict.shop.sort.priceDesc}</option>
                <option value="popularity">{dict.shop.sort.popularity}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-500">{fx.activeFilters}:</span>
            {activeFilters.map((f, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 border border-gold-400/40 bg-gold-400/10 px-2.5 py-1 text-xs text-brown-900"
              >
                {f}
              </span>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline"
            >
              <X className="size-3" />
              {dict.shop.clearFilters}
            </button>
          </div>
        )}

        {/* Grid */}
        {shown.length ? (
          <div ref={gridScope}>
            <ProductGrid products={shown} columns={3} />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-24 text-center">
            <Search className="size-8 text-sand-300" aria-hidden />
            <p className="heading-display text-xl">{dict.shop.empty}</p>
            <p className="text-sm text-muted-500">{dict.shop.emptyDescription}</p>
            <button type="button" onClick={clearAll} className="btn-outline mt-2">
              {dict.shop.clearFilters}
            </button>
          </div>
        )}

        {/* Load more */}
        {visible < filtered.length && (
          <div className="mt-12 text-center">
            <button type="button" onClick={loadMore} disabled={loadingMore} className="btn-outline">
              {loadingMore ? <Loader2 className="size-4 animate-spin" /> : null}
              {dict.shop.loadMore}
            </button>
            <p className="mt-3 text-xs text-muted-500">
              {format(dict.shop.showingOf, { shown: shown.length, total: filtered.length })}
            </p>
          </div>
        )}
      </div>

      {/* Mobile filters drawer */}
      <div
        className={cn(
          "fixed inset-0 z-80 lg:hidden",
          mobileFiltersOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!mobileFiltersOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-brown-900/50 transition-opacity",
            mobileFiltersOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileFiltersOpen(false)}
        />
        <div
          className={cn(
            "absolute end-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-sand-50 p-6 shadow-2xl transition-transform duration-400 ease-[var(--ease-lux)]",
            mobileFiltersOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full",
          )}
          role="dialog"
          aria-label={fx.title}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="heading-display text-xl">{fx.title}</h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label={dict.common.close}
              className="flex size-9 items-center justify-center"
            >
              <X className="size-5" />
            </button>
          </div>
          {FiltersPanel}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="btn-primary mt-8 w-full"
          >
            {fx.apply}
          </button>
        </div>
      </div>

      {/* a11y title anchor */}
      <h1 className="sr-only">{title}</h1>
    </div>
  );
}
