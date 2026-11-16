"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX, Clock, X } from "lucide-react";
import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { searchProducts, POPULAR_SEARCHES } from "@/lib/services/search.service";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * SEARCH PAGE (client because the query lives in the URL).
 * Instant suggestions dropdown, results grid, history + no-results states.
 */
export default function SearchPage() {
  return (
    <Suspense>
      <SearchInner />
    </Suspense>
  );
}

const HISTORY_KEY = "sp-search-history";

function SearchInner() {
  const { dict, text, href } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const [input, setInput] = useState(query);
  const [results, setResults] = useState<Product[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  /* Adjust the field when the URL query changes (render-phase pattern). */
  const [prevQuery, setPrevQuery] = useState(query);
  if (prevQuery !== query) {
    setPrevQuery(query);
    setInput(query);
  }

  /* Restore history after mount (localStorage is browser-only). */
  useEffect(() => {
    queueMicrotask(() => {
      try {
        setHistory(JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]"));
      } catch {
        /* corrupted history is simply ignored */
      }
    });
  }, []);

  /* Empty query resolves to no results; searches resolve asynchronously. */
  useEffect(() => {
    let cancelled = false;
    const term = query.trim();
    Promise.resolve(term ? searchProducts(term, 24) : []).then((items) => {
      if (!cancelled) setResults(items);
    });
    return () => {
      cancelled = true;
    };
  }, [query]);

  const submit = (term: string) => {
    const value = term.trim();
    if (!value) return;
    const next = [value, ...history.filter((h) => h !== value)].slice(0, 6);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    setHistory(next);
    router.push(`${href("/search")}?q=${encodeURIComponent(value)}`);
  };

  return (
    <div className="pb-20">
      {/* Search box */}
      <div className="border-b border-line bg-sand-50">
        <div className="container-lux py-12 text-center">
          <SectionHeading title={dict.search.title} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="mx-auto mt-8 flex max-w-xl items-center border border-line bg-white px-4 focus-within:border-gold-400"
            role="search"
          >
            <Search className="size-4 shrink-0 text-muted-500" aria-hidden />
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={dict.search.placeholder}
              aria-label={dict.search.title}
              className="w-full bg-transparent px-3 py-3.5 text-sm focus:outline-none"
            />
          </form>

          {/* Popular searches */}
          {results.length === 0 && !query && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-muted-500">{dict.search.popular}:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term.en}
                  type="button"
                  onClick={() => submit(text(term))}
                  className="border border-line px-3 py-1.5 text-xs text-brown-900 transition-colors hover:border-gold-400 hover:text-gold-500"
                >
                  {text(term)}
                </button>
              ))}
            </div>
          )}

          {/* History */}
          {history.length > 0 && results.length === 0 && !query && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="flex items-center gap-1 text-xs text-muted-500">
                <Clock className="size-3" /> {dict.search.history}:
              </span>
              {history.map((term) => (
                <span key={term} className="inline-flex items-center gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => submit(term)}
                    className="border border-line px-2.5 py-1 transition-colors hover:border-gold-400"
                  >
                    {term}
                  </button>
                  <button
                    type="button"
                    aria-label={dict.search.clearHistory}
                    onClick={() => {
                      const next = history.filter((h) => h !== term);
                      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
                      setHistory(next);
                    }}
                    className="text-muted-500 hover:text-red-700"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container-lux pt-10">
        {!query.trim() ? (
          <>
            <p className="text-center text-sm text-muted-500">{dict.search.emptyQuery}</p>
            <SuggestionsGrid />
          </>
        ) : results.length ? (
          <>
            <h2 className="heading-display mb-8 text-xl">
              {dict.search.resultsFor.replace("{{query}}", query)}{" "}
              <span className="text-sm font-normal text-muted-500">({results.length})</span>
            </h2>
            <ProductGrid products={results} />
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <SearchX className="size-10 text-sand-300" aria-hidden />
            <p className="heading-display text-xl">{dict.search.noResults}</p>
            <p className="text-sm text-muted-500">{dict.search.noResultsDescription}</p>
            <Link href={href("/shop")} className="btn-outline mt-2">
              {dict.nav.shop}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/** Featured suggestions shown before a query is typed. */
function SuggestionsGrid() {
  const { dict } = useI18n();
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    import("@/lib/data/products").then(({ PRODUCTS }) => {
      setItems([...PRODUCTS].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, 4));
    });
  }, []);

  if (!items.length) return null;

  return (
    <div className="mt-12">
      <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-500">
        {dict.search.suggestions}
      </h3>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
