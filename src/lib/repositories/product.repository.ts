import type { Product, ProductQuery } from "@/types";
import { PRODUCTS } from "@/lib/data/products";

/**
 * Product repository — the abstraction between the UI and the data source.
 *
 * Current implementation: local demo catalogue.
 * Future implementation: WooCommerce REST API / Store API. Replace the
 * functions inside `mockProductRepository` with network calls and keep the
 * same interface — no UI changes required. See docs/WOOCOMMERCE.md.
 */
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getById(id: string): Promise<Product | null>;
  getBySlug(slug: string): Promise<Product | null>;
  getByCategory(categoryId: string): Promise<Product[]>;
  getNewArrivals(limit?: number): Promise<Product[]>;
  getBestSellers(limit?: number): Promise<Product[]>;
  getOnSale(limit?: number): Promise<Product[]>;
  getFeatured(limit?: number): Promise<Product[]>;
  getRelated(product: Product): Promise<Product[]>;
  find(query: ProductQuery): Promise<Product[]>;
}

const delay = (ms = 0) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Simulates network latency so loading states behave realistically. */
export const mockProductRepository: ProductRepository = {
  async getAll() {
    "use cache";
    await delay();
    return [...PRODUCTS];
  },

  async getById(id) {
    "use cache";
    await delay();
    return PRODUCTS.find((p) => p.id === id) ?? null;
  },

  async getBySlug(slug) {
    "use cache";
    await delay();
    return PRODUCTS.find((p) => p.slug === slug) ?? null;
  },

  async getByCategory(categoryId) {
    "use cache";
    await delay();
    return PRODUCTS.filter(
      (p) => p.categoryId === categoryId || p.extraCategoryIds.includes(categoryId),
    );
  },

  async getNewArrivals(limit) {
    "use cache";
    await delay();
    const items = PRODUCTS.filter((p) => p.isNew);
    return typeof limit === "number" ? items.slice(0, limit) : items;
  },

  async getBestSellers(limit) {
    "use cache";
    await delay();
    const items = PRODUCTS.filter((p) => p.isBestSeller);
    return typeof limit === "number" ? items.slice(0, limit) : items;
  },

  async getOnSale(limit) {
    "use cache";
    await delay();
    const items = PRODUCTS.filter((p) => p.salePrice !== undefined);
    return typeof limit === "number" ? items.slice(0, limit) : items;
  },

  async getFeatured(limit) {
    "use cache";
    await delay();
    const items = PRODUCTS.filter((p) => p.isFeatured);
    return typeof limit === "number" ? items.slice(0, limit) : items;
  },

  async getRelated(product) {
    "use cache";
    await delay();
    if (product.relatedIds?.length) {
      const explicit = product.relatedIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p));
      if (explicit.length) return explicit.slice(0, 8);
    }
    return PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.categoryId === product.categoryId ||
          p.extraCategoryIds.includes(product.categoryId) ||
          product.extraCategoryIds.includes(p.categoryId)),
    ).slice(0, 8);
  },

  async find(query) {
    "use cache";
    await delay();
    return PRODUCTS.filter((p) => {
      if (query.filters?.categoryIds?.length) {
        const cats = [p.categoryId, ...p.extraCategoryIds];
        if (!query.filters.categoryIds.some((c) => cats.includes(c))) return false;
      }
      return true;
    });
  },
};
