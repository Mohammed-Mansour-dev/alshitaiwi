import type {
  Product,
  ProductGender,
  ProductQuery,
  ProductSort,
} from "@/types";
import { effectivePrice } from "@/types";
import { PRODUCTS } from "@/lib/data/products";
import { normalizeSearch } from "@/lib/utils/format";

/**
 * Client-safe product lookups — synchronous helpers over the local demo
 * catalogue. They are imported by client components (wishlist, recently
 * viewed, shop filters), so this file must never touch the repository or
 * any server-only module.
 */

const PRODUCTS_BY_SLUG = new Map<string, Product>(
  PRODUCTS.map((p) => [p.slug, p] as const),
);
const PRODUCTS_BY_ID = new Map<string, Product>(
  PRODUCTS.map((p) => [p.id, p] as const),
);

/** Sync lookup by slug list (used by recently-viewed over local demo data). */
export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((slug) => PRODUCTS_BY_SLUG.get(slug))
    .filter((p): p is Product => Boolean(p));
}

/** Sync lookup by id list (used by wishlist/cart over local demo data). */
export function getProductsByIdsSync(ids: string[]): Product[] {
  return ids
    .map((id) => PRODUCTS_BY_ID.get(id))
    .filter((p): p is Product => Boolean(p));
}

/** Matches a product against a normalized search term (bilingual). */
export function matchesSearch(product: Product, term: string, locale: "ar" | "en"): boolean {
  const q = normalizeSearch(term);
  if (!q) return true;
  const haystack = [
    product.name.ar,
    product.name.en,
    product.brandId,
    product.sku,
    product.fragranceFamily.ar,
    product.fragranceFamily.en,
    ...Object.values(product.description),
  ]
    .join(" ")
    .toLowerCase();
  const localized = normalizeSearch(product.name[locale]);
  return normalizeSearch(haystack).includes(q) || localized.includes(q);
}

export function matchesFilters(
  product: Product,
  filters: ProductQuery["filters"],
): boolean {
  if (!filters) return true;
  if (filters.categoryIds?.length) {
    const cats = [product.categoryId, ...product.extraCategoryIds];
    if (!filters.categoryIds.some((c) => cats.includes(c))) return false;
  }
  if (filters.brandIds?.length && !filters.brandIds.includes(product.brandId)) {
    return false;
  }
  if (filters.genders?.length && !filters.genders.includes(product.gender)) {
    return false;
  }
  const price = effectivePrice(product);
  if (filters.minPrice !== undefined && price < filters.minPrice) return false;
  if (filters.maxPrice !== undefined && price > filters.maxPrice) return false;
  if (filters.inStockOnly && !product.inStock) return false;
  if (filters.onSaleOnly && product.salePrice === undefined) return false;
  return true;
}

export function sortBy(products: Product[], sort: ProductSort = "newest"): Product[] {
  const items = [...products];
  switch (sort) {
    case "price-asc":
      return items.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    case "price-desc":
      return items.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    case "popularity":
      return items.sort(
        (a, b) => (b.rating?.count ?? 0) - (a.rating?.count ?? 0),
      );
    case "newest":
    default:
      return items.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  }
}

export function genderLabelKey(gender: ProductGender): "genderMen" | "genderWomen" | "genderUnisex" {
  switch (gender) {
    case "men":
      return "genderMen";
    case "women":
      return "genderWomen";
    default:
      return "genderUnisex";
  }
}
