import { PRODUCTS } from "@/lib/data/products";
import { CATEGORIES } from "@/lib/data/categories";
import { normalizeSearch } from "@/lib/utils/format";
import type { Product } from "@/types";

/**
 * Search service — instant search over the demo catalogue.
 *
 * Client-safe: imported by the header suggestion box and the search page,
 * so it must not touch the server-only repository. The future WooCommerce
 * implementation will hit the Store API
 * (`/wc/store/v1/products?search=`) from a route handler instead.
 */

export interface SearchSuggestion {
  product: Product;
}

export async function searchProducts(
  term: string,
  limit = 20,
): Promise<Product[]> {
  if (!term.trim()) return [];
  const q = normalizeSearch(term);
  return PRODUCTS.filter((p) => {
    const haystack = normalizeSearch(
      [p.name.ar, p.name.en, p.sku, p.brandId, p.fragranceFamily.ar, p.fragranceFamily.en].join(" "),
    );
    return haystack.includes(q);
  }).slice(0, limit);
}

export async function suggestProducts(term: string, limit = 6): Promise<Product[]> {
  return searchProducts(term, limit);
}

/** Popular search chips (real category names, not invented keywords). */
export const POPULAR_SEARCHES = CATEGORIES.filter((c) => !c.isPseudo).map(
  (c) => c.name,
);
