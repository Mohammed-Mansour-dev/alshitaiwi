# WooCommerce Integration Guide

This document describes every seam between the storefront and a future
WooCommerce backend. The store was built **WooCommerce-ready**: the UI never
touches raw data — it always goes through a service layer, which goes through
a repository. Swapping the data source is a repository-only change.

```
Pages / Client Components
        │
        ▼
Services  (src/lib/services/*.service.ts)      — business logic, query pipelines
        │
        ▼
Repositories  (src/lib/repositories/*.repository.ts)  — THE SWAP POINT
        │
        ▼
Mock data  (src/lib/data/*.ts)                 — today's demo catalogue
```

> **Rule followed throughout the codebase:** no invented business data is
> presented as official. Every demo record is flagged `isDemo`/`isPlaceholder`
> and the UI shows a demo badge. The WooCommerce connection is what makes the
> data real.

---

## 1. Recommended WooCommerce setup

| Area | Recommendation |
| --- | --- |
| Store API | WooCommerce **Store API** (`/wc/store/v1`) for guest cart/checkout, or **REST API** (`/wp-json/wc/v3`) with keys for server-side reads. |
| Authentication | Read-only key/secret pair for the storefront; read/write only for order creation. Keep secrets server-side only. |
| Currency | Set the WooCommerce store currency to **YER**. The site's centralized currency system (`src/lib/utils/currency.ts`) converts YER → SAR/USD for display only. |
| Language | WPML/Polylang with Arabic + English, matching the `ar`/`en` locales used here. Product names/descriptions must exist in both languages. |
| Images | Upload originals to the WP media library; the storefront uses `src`-based images (SmartImage supports plain URLs). |

## 2. What maps to what

| Storefront concept | WooCommerce object | Notes |
| --- | --- | --- |
| `Product` | `product` | Simple or variable products. See type mapping below. |
| Product variation | `product_variation` | Matches the existing `variations[]` model (size/concentration). |
| `Category` | product category (`category`) | Arabic + English names; `isPseudo` categories ("best-sellers") stay client-side. |
| `Collection` | custom taxonomy `pa_collection` or tags | Keep as a WP taxonomy so it can be edited without code. |
| `Brand` | `pa_brand` attribute / brands plugin | |
| `Offer` | Store-wide sale or coupon | Coupons already exist in the demo (`WELCOME10`, `SHITAIWI15`, `OUD5000`, `FREESHIP`). |
| `Branch` | ACF options page or custom post type | Not a WooCommerce concept — needs a small CPT. |
| `Order` | `order` | Created via Store API checkout or REST API. |
| `Coupon` | `coupon` | Validate server-side at checkout, never client-side. |
| Testimonials | reviews on a dedicated product/CPT | |
| Delivery/payment methods | WooCommerce shipping zones / gateways | Arabic + English labels. |

## 3. Repository swap (the only required change)

### 3.1 Product repository — `src/lib/repositories/product.repository.ts`

Implement the same `ProductRepository` interface with REST calls:

```ts
const BASE = `${process.env.WOOCOMMERCE_STORE_URL}/wp-json/wc/${process.env.WOOCOMMERCE_API_VERSION}`;

async function wc(path: string, params: Record<string, string> = {}) {
  const auth = Buffer.from(
    `${process.env.WOOCOMMERCE_KEY}:${process.env.WOOCOMMERCE_SECRET}`,
  ).toString("base64");
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Basic ${auth}` },
    next: { tags: ["woocommerce"] }, // or "use cache" + revalidateTag
  });
  if (!res.ok) throw new Error(`WooCommerce ${res.status}`);
  return res.json();
}

export const wooProductRepository: ProductRepository = {
  getAll: () => wc("/products", { per_page: "100" }).then(mapProducts),
  getBySlug: (slug) => wc("/products", { slug }).then((r) => mapProducts(r)[0] ?? null),
  // getNewArrivals → orderby=date, getBestSellers → meta total_sales,
  // getOnSale → on_sale=true, getFeatured → featured=true ...
};
```

Keep the `"use cache"` directives (or add `next: { revalidate: N }`) so pages
remain prerenderable under `cacheComponents`.

### 3.2 Type mapping (`src/types/product.ts` → WooCommerce fields)

| Local field | WooCommerce field |
| --- | --- |
| `id` | `id` (stringified) |
| `slug` | `slug` |
| `name.ar/en` | WPML translations of `name` |
| `description.ar/en` | WPML translations of `description` |
| `price` / `salePrice` | `prices.price` / `prices.sale_price` (converted to YER **integers**) |
| `variations[]` | `variations` + per-variation `prices` |
| `inStock` | `stock_status === "instock"` |
| `images[]` | `images[].src` |
| `brandId` | `brands[0].slug` (or `pa_brand`) |
| `categoryId` / `extraCategoryIds` | `categories[].slug` (first = primary) |
| `isNew` / `isBestSeller` / `isFeatured` | derived: `date_created` (30 days), `total_sales`, `featured` |
| `releaseDate` | `date_created` |
| `rating` | `average_rating` / `rating_count` |
| `fragranceFamily` | attribute `pa_fragrance-family` (create this attribute) |
| `reviews[]` | Store API `/products/{id}/reviews` (only approved) |

> **Price units:** WooCommerce stores minor units (fils). Divide by 100 once,
> in the mapper, and store YER integers everywhere else.

### 3.3 Catalogue repository — `src/lib/repositories/catalog.repository.ts`

Same pattern per interface:

- `CategoryRepository` → `/wp-json/wp/v2/product_cat` (WPML for `name.ar/en`).
- `CollectionRepository` → `/wp-json/wp/v2/collection` (custom taxonomy).
- `BranchRepository` → custom endpoint or CPT REST (`/wp-json/wp/v2/branch`),
  including `name`, `address`, `phone`, `hours`, `mapUrl` per branch.
- `TestimonialRepository` → approved product reviews or a `testimonial` CPT.

## 4. Order flow

Today `createDemoOrder` (`src/lib/services/checkout.service.ts`) builds the
order client-side and persists it to `localStorage` (key `sp-orders`). To go
live:

1. Replace the client-side order creation with a POST to a **route handler**
   (`src/app/api/checkout/route.ts` — create it), which validates the cart
   against WooCommerce (prices/coupons must be verified server-side).
2. The Store API checkout (`/wc/store/v1/checkout`) handles payment gateways.
3. Keep writing a local record for the confirmation page, but treat the
   WooCommerce order number as the source of truth.
4. Never trust client-side totals: recalculate `totals` server-side before
   creating the order.

## 5. Search

`src/lib/services/search.service.ts` currently searches the local catalogue in
the browser. Server-side alternative: a route handler proxying
`/wc/store/v1/products?search=…&per_page=…`, returning mapped products. Keep
the same `searchProducts(term, limit)` signature so the header/search page
don't change.

## 6. Invalidation

- Tag WooCommerce fetches (`next: { tags: ["woocommerce"] }`) and call
  `revalidateTag("woocommerce")` from a WP webhook (product updated) via a
  small route handler protected by a shared secret.
- Minimum sensible revalidation for product lists: 15 minutes.

## 7. Checklist to go live

- [ ] WooCommerce store currency = YER, tax/shipping configured to match Yemen.
- [ ] WPML/Polylang: every product, category, collection, page in ar + en.
- [ ] Repository implementations pass typecheck (`ProductRepository` interface).
- [ ] Remove `isDemo`/`isPlaceholder` flags and demo badges when data is real.
- [ ] Replace mock auth (`src/store/auth.ts`, demo login) with real accounts
      (Store API `/wc/store/v1/cart/items` requires a nonce + customer session;
      full accounts need the REST API customers endpoint).
- [ ] Move coupons/delivery/payment to WooCommerce objects.
- [ ] Real branches/contact details replace placeholder data (see
      docs/BUSINESS-INFO-NEEDED.md).
