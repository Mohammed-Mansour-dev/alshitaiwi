# AL-SHITAIWI PERFUMES — الشيتيوي للعطور

A bilingual (Arabic RTL / English) luxury perfume e-commerce storefront for
AL-SHITAIWI PERFUMES (Yemen), built with **Next.js 16** and a
**WooCommerce-ready** architecture. The repository ships with a complete demo
catalogue so the full shopping flow works out of the box; the data layer is
designed to be swapped for WooCommerce without touching the UI (see
[docs/WOOCOMMERCE.md](docs/WOOCOMMERCE.md)).

> **Demo status:** every product, price, review, branch, coupon and policy text
> is placeholder data flagged `isDemo`/`isPlaceholder`, never presented as
> official. See [docs/BUSINESS-INFO-NEEDED.md](docs/BUSINESS-INFO-NEEDED.md)
> for the information needed from the business before launch.

## Stack

- **Next.js 16** (App Router, `src/` directory, Turbopack, `cacheComponents`
  + partial prerendering enabled)
- **React 19**, **TypeScript** (strict)
- **Tailwind CSS v4** (light luxury theme, logical properties for RTL/LTR)
- **GSAP + ScrollTrigger** with native browser scrolling (no virtual scroll
  library; motion respects `prefers-reduced-motion`)
- **Zustand** (cart, wishlist, auth, orders, currency, UI state — persisted
  to `localStorage` under `sp-*` keys)
- **react-hook-form + zod** for forms

## Getting started

```bash
pnpm install
pnpm dev           # http://localhost:3000 → redirects to /ar
pnpm build
pnpm lint
pnpm exec tsc --noEmit
```

Optional environment variables: copy `.env.example` → `.env.local`.
Nothing is required for the demo; the WooCommerce variables activate the real
data layer later.

## Architecture

```
src/
├── app/
│   ├── proxy.ts                  # locale routing (Next 16 "proxy", ex-middleware)
│   ├── sitemap.ts / robots.ts    # SEO
│   └── [locale]/                 # ar (default, RTL) / en
│       ├── page.tsx              # home
│       ├── shop/ category/ product/ search/
│       ├── offers/ collections/ new-arrivals/ best-sellers/
│       ├── cart/ checkout/ wishlist/
│       ├── account/ (+ login, register, orders, addresses, profile…)
│       ├── branches/ about/ contact/ faq/
│       └── policies (shipping, return, privacy, terms)
├── components/                   # layout, home, products, ui, animations…
├── lib/
│   ├── data/                     # demo catalogue (typed records)
│   ├── repositories/             # ★ THE WooCommerce swap point
│   ├── services/                 # business logic (server) + client lookups
│   ├── localization/             # ar.ts dictionary (source of truth) + en.ts
│   └── utils/                    # currency, formatting
├── providers/                    # I18nProvider and global UI providers
├── store/                        # Zustand stores (persisted)
└── types/                        # domain types + helpers
```

### Key conventions

- **i18n is custom-built**: `ar.ts` is the dictionary source of truth
  (`Dictionary = typeof ar`); `en.ts` is typed against it. `useI18n()`
  provides `dict`, `text()`, `format()` and locale-prefixed `href()`.
  Locale lives in the path (`/ar/...`, `/en/...`); the proxy redirect
  honours the `NEXT_LOCALE` cookie.
- **Currency is centralized**: all prices are stored in **YER** integers and
  converted for display only (SAR/USD demo rates) via
  `src/lib/utils/currency.ts`. Never hardcode currency symbols.
- **Repository pattern**: UI → service → repository → (mock data today,
  WooCommerce REST/Store API tomorrow). Interfaces in
  `src/lib/repositories/*.repository.ts` define the contract.
- **cacheComponents**: repository reads are marked `"use cache"`, so pages
  prerender statically; URL-dependent client parts stream inside Suspense.
- **Design system**: light theme only (`bg #EEE5DA`, primary `#27221F`,
  sand `#D6C3AA`, gold `#B89A63`, cream `#F8F5F0`, muted `#81766C`),
  with Arabic friendly system sans and serif display fallbacks so builds do not
  depend on a network font download.
- **RTL-first**: logical utilities (`ps/pe`, `ms/me`, `start/end`,
  `rtl:rotate-180`) — no physical `left/right` in layout code.

## Features

- Hero with GSAP logo flight animation (desktop, scroll-scrubbed) and an
  optional campaign video slot (`/videos/hero.mp4`, poster fallback).
- Full shopping flow: smart search with instant suggestions, category/shop
  filtering and sorting, product pages (gallery, variations, reviews, sticky
  add-to-cart), mini-cart drawer, cart, validated multi-step checkout with
  coupons and order confirmation.
- Account area with demo auth, order history, addresses, profile.
- Wishlist, recently viewed, product recommendations.
- Offers, collections, branches (map links), FAQ, newsletter, policy pages.
- 404/error states, breadcrumbs, skip-link, aria labels, reduced-motion
  support.

## Demo helpers (for testing)

- Login accepts **any** credentials (creates a demo session).
- Coupons: `WELCOME10` (10%), `SHITAIWI15` (15%), `OUD5000` (fixed 5,000 YER),
  `FREESHIP` (free shipping).

## Documentation

- [docs/WOOCOMMERCE.md](docs/WOOCOMMERCE.md) — integration points, type
  mapping, order flow, go-live checklist.
- [docs/BUSINESS-INFO-NEEDED.md](docs/BUSINESS-INFO-NEEDED.md) — the full
  list of official information needed from the business.
