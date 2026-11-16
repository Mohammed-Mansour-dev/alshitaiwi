# Information Needed from the Business

Everything below is currently **placeholder/demo data** (flagged in the code
with `isDemo` / `isPlaceholder` and shown with a demo badge in the UI). It must
be replaced with official information before launch. Items are grouped by the
file that needs updating.

## 1. Brand identity
- [x] Official SVG logo supplied with the project and installed at
      `public/logos/logo.svg` (used by the shared header/footer logo component).
- [ ] Official Arabic and English brand names to use everywhere
      (currently «الشيتيوي للعطور» / AL-SHITAIWI PERFUMES).
- [ ] Tagline / slogan in both languages (used in the hero and meta tags).
- [ ] Brand colors confirmation (the current palette — sand, gold, deep
      brown — is an assumption, not an official brand guide).

## 2. Contact & social (`src/lib/data/site-settings.ts`)
- [ ] Official phone number(s) and WhatsApp number.
- [ ] Official email address(es).
- [ ] Instagram and Facebook URLs (and any other channels: TikTok, X…).
- [ ] The real announcement-bar messages (currently rotating demo text).
- [ ] Working hours, if they should be displayed.

## 3. Branches (`src/lib/data/branches.ts`)
All branch records are placeholders:
- [ ] The complete list of branches (names, cities, districts).
- [ ] Exact address for each branch (street, building, landmarks).
- [ ] Phone number per branch.
- [ ] Opening hours per branch.
- [ ] Google Maps link / coordinates per branch (for the map link button).
- [ ] Real branch photos (currently generic placeholder imagery).

## 4. Products & catalogue
- [ ] Full official product list: names (ar/en), descriptions, sizes and
      concentrations, prices in YER, sale prices, SKU codes.
- [ ] Real product photography (currently placeholder Unsplash imagery in
      `public/images/products/`).
- [ ] Which products are "new", "best sellers", "featured" (the current
      flags are invented for the demo).
- [ ] Fragrance family classification per product (oud, rose, musk…).
- [ ] Categories and their official Arabic/English names (current category
      list is a placeholder; "best-sellers" is pseudo-generated).
- [ ] Collections (curated sets) with their member products and photos.
- [ ] Real customer reviews/ratings (all current reviews are fabricated
      and must be removed or replaced by real approved reviews).

## 5. Offers & coupons (`src/lib/data/offers.ts`, `coupons.ts`)
- [ ] Active promotions and their real terms and dates.
- [ ] Real coupon codes, discount types (percent/fixed/free shipping),
      values, minimum order and expiry.
      Demo codes: WELCOME10, SHITAIWI15, OUD5000, FREESHIP — these are
      demo-only and must not ship to production.

## 6. Delivery & payment (`src/lib/data/delivery.ts`, `payment.ts`)
- [ ] Delivery methods actually offered (e.g. local Sanaa delivery,
      domestic shipping, international?) with real costs in YER.
- [ ] Delivery time estimates per region.
- [ ] Payment methods accepted (cash on delivery? bank transfer?
      local wallets? cards?) — current options are placeholders.
- [ ] Free-shipping threshold, if any.

## 7. Hero media (`src/lib/data/hero-media.ts`)
- [ ] Optional: an official campaign video for `/videos/hero.mp4`
      (the hero falls back to a poster image until provided).
- [ ] Official hero visual (currently placeholder Unsplash imagery).

## 8. Content pages
- [ ] Shipping policy — official terms (the current text is generic
      placeholder copy pending legal review).
- [ ] Return & exchange policy — official terms.
- [ ] Privacy policy — official terms.
- [ ] Terms & conditions — official terms.
- [ ] FAQ — real frequently asked questions and answers
      (`src/lib/localization/dictionaries/ar.ts` → `faq`).
- [ ] About page — real brand story, history, values
      (`dict.about` in the dictionaries).
- [ ] Any legal disclaimers required in Yemen.

## 9. Business rules
- [ ] Currency policy: is YER the only accepted payment currency, and are
      SAR/USD display conversions actually wanted? Real exchange rate
      source (currently hardcoded demo rates in
      `src/lib/utils/currency.ts`).
- [ ] Order quantity limits (e.g. max units per product).
- [ ] Tax/vat applicability.
- [ ] Whether customer accounts are required to order.

## 10. Technical
- [ ] WooCommerce store URL + REST API keys (when ready — see
      docs/WOOCOMMERCE.md).
- [ ] Domain for production (currently assumed
      `https://alshitaiwiperfumes.com` in metadata/sitemap).
- [ ] Analytics / tracking IDs (if any).
