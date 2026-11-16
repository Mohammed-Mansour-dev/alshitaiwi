import type {
  PaginatedResult,
  Product,
  ProductQuery,
} from "@/types";
import { effectivePrice } from "@/types";
import { mockProductRepository } from "@/lib/repositories/product.repository";
import {
  matchesSearch,
  matchesFilters,
  sortBy,
} from "@/lib/services/product-lookup";

/**
 * Product service — server-side business logic over the repository.
 * Synchronous client-side helpers live in `product-lookup.ts` (this file's
 * import of the repository keeps it out of the client bundle).
 *
 * Every function here awaits cached repository data ("use cache" in the
 * mock repository), so pages that call them can be prerendered with
 * cacheComponents. When WooCommerce takes over, only the repository
 * changes — see docs/WOOCOMMERCE.md.
 */

const repo = mockProductRepository;

export async function getAllProducts(): Promise<Product[]> {
  return repo.getAll();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return repo.getBySlug(slug);
}

export async function getProductById(id: string): Promise<Product | null> {
  return repo.getById(id);
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const all = await repo.getAll();
  return ids
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export async function getNewArrivals(limit?: number): Promise<Product[]> {
  const items = await repo.getNewArrivals();
  return sortBy(items, "newest").slice(0, limit ?? items.length);
}

export async function getBestSellers(limit?: number): Promise<Product[]> {
  const items = await repo.getBestSellers();
  return items.slice(0, limit ?? items.length);
}

export async function getOnSaleProducts(limit?: number): Promise<Product[]> {
  const items = await repo.getOnSale();
  return items.slice(0, limit ?? items.length);
}

export async function getFeaturedProducts(limit?: number): Promise<Product[]> {
  const items = await repo.getFeatured();
  return items.slice(0, limit ?? items.length);
}

export async function getRelatedProducts(product: Product): Promise<Product[]> {
  return repo.getRelated(product);
}

/** Full query pipeline: search → filter → sort → paginate. */
export async function queryProducts(query: ProductQuery = {}): Promise<PaginatedResult<Product>> {
  const all = await repo.getAll();
  const search = query.search ?? "";
  let items = all.filter((p) => matchesSearch(p, search, "ar") || matchesSearch(p, search, "en"));
  items = items.filter((p) => matchesFilters(p, query.filters));
  items = sortBy(items, query.sort ?? "newest");

  const offset = query.offset ?? 0;
  const limit = query.limit ?? items.length;
  const page = items.slice(offset, offset + limit);
  return {
    items: page,
    total: items.length,
    offset,
    limit,
    hasMore: offset + limit < items.length,
  };
}

/** Price bounds across the catalogue — used by the price filter slider. */
export async function getPriceBounds(): Promise<{ min: number; max: number }> {
  const all = await repo.getAll();
  const prices = all.map((p) => effectivePrice(p));
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
