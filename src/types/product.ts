import type { LocalizedText } from "./localization";

export type ProductGender = "men" | "women" | "unisex";

export type ProductFlag = "new" | "best-seller" | "sale" | "featured";

export interface FragranceNotes {
  top: LocalizedText[];
  heart: LocalizedText[];
  base: LocalizedText[];
}

/** A purchasable size/volume variant of a product. */
export interface ProductVariation {
  id: string;
  /** e.g. "50ml" / "100ml" / "40g" */
  volume: string;
  /** Price in the store base currency. */
  price: number;
  salePrice?: number;
  inStock: boolean;
  sku: string;
}

export interface ProductReview {
  id: string;
  author: LocalizedText;
  rating: number;
  /** ISO date string. */
  date: string;
  comment: LocalizedText;
  /** Reviews are demonstration content until WooCommerce manages them. */
  isDemo: true;
}

export interface ProductRating {
  average: number;
  count: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: LocalizedText;
  /** Brand id referencing src/lib/data/brands.ts */
  brandId: string;
  categoryId: string;
  extraCategoryIds: string[];
  description: LocalizedText;
  longDescription?: LocalizedText;
  /** Price in the store BASE currency (see ExchangeRates). */
  price: number;
  salePrice?: number;
  images: string[];
  inStock: boolean;
  stockQuantity?: number;
  gender: ProductGender;
  fragranceFamily: LocalizedText;
  notes?: FragranceNotes;
  variations?: ProductVariation[];
  rating?: ProductRating;
  reviews?: ProductReview[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  /** ISO date — used for "newest" sorting. */
  releaseDate: string;
  /** Optional explicit related products; falls back to same category. */
  relatedIds?: string[];
}

export interface ProductFilters {
  categoryIds: string[];
  brandIds: string[];
  genders: ProductGender[];
  maxPrice?: number;
  minPrice?: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
}

export type ProductSort = "newest" | "price-asc" | "price-desc" | "popularity";

export interface ProductQuery {
  search?: string;
  sort?: ProductSort;
  filters?: Partial<ProductFilters>;
  limit?: number;
  offset?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  offset: number;
  limit: number;
  hasMore: boolean;
}

/** Effective selling price (sale price when available). */
export function effectivePrice(product: Pick<Product, "price" | "salePrice">): number {
  return product.salePrice ?? product.price;
}

export function discountPercent(product: Pick<Product, "price" | "salePrice">): number | null {
  if (!product.salePrice || product.salePrice >= product.price) return null;
  return Math.round((1 - product.salePrice / product.price) * 100);
}

export function productFlags(product: Product): ProductFlag[] {
  const flags: ProductFlag[] = [];
  if (product.isNew) flags.push("new");
  if (product.isBestSeller) flags.push("best-seller");
  if (discountPercent(product) !== null) flags.push("sale");
  if (product.isFeatured) flags.push("featured");
  return flags;
}
