// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import { isLocale, type Locale } from "@/types";
// import { getDictionary } from "@/lib/localization";
// import { PRODUCTS } from "@/lib/data/products";
// import {
//   getProductBySlug,
//   getRelatedProducts,
// } from "@/lib/services/product.service";
// import { getCategory } from "@/lib/data/categories";
// import { getBrand } from "@/lib/data/brands";
// import { PageShell } from "@/components/layout/page-shell";
// import { Breadcrumbs } from "@/components/ui/breadcrumbs";
// import { ProductGallery } from "@/components/products/product-gallery";
// import { ProductInfo } from "@/components/products/product-info";
// import { RelatedProducts, RecentlyViewed } from "@/components/products/product-extras";
// import { ReviewsSection } from "@/components/products/reviews-section";
// import { StickyAddToCart } from "@/components/products/sticky-add-to-cart";
// import { DemoNote } from "@/components/ui/demo-note";
// import { Suspense } from "react";

// export function generateStaticParams() {
//   return PRODUCTS.flatMap((p) => [
//     { locale: "ar", slug: p.slug },
//     { locale: "en", slug: p.slug },
//   ]);
// }

// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ locale: string; slug: string }>;
// }): Promise<Metadata> {
//   const { locale, slug } = await params;
//   const safe: Locale = isLocale(locale) ? locale : "ar";
//   const dict = getDictionary(safe);
//   const product = await getProductBySlug(slug);
//   if (!product) return { title: dict.notFound.title };

//   return {
//     title: `${product.name[safe]} | ${dict.brand.nameEn}`,
//     description: product.description[safe],
//     alternates: { canonical: `/${safe}/product/${slug}` },
//     openGraph: {
//       type: "website",
//       title: product.name[safe],
//       description: product.description[safe],
//       images: product.images.map((image) => ({ url: image })),
//     },
//   };
// }

// export default async function ProductPage({
//   params,
// }: {
//   params: Promise<{ locale: string; slug: string }>;
// }) {
//   const { locale, slug } = await params;
//   const safe: Locale = isLocale(locale) ? locale : "ar";
//   const dict = getDictionary(safe);

//   const product = await getProductBySlug(slug);
//   if (!product) notFound();

//   const related = await getRelatedProducts(product);
//   const brand = getBrand(product.brandId);
//   const category = getCategory(product.categoryId);

//   /* Product structured data (demo pricing). */
//   const jsonLd = {
//     "@context": "https://schema.org",
//     "@type": "Product",
//     name: product.name[safe],
//     description: product.description[safe],
//     sku: product.sku,
//     brand: { "@type": "Brand", name: brand?.name[safe] ?? product.brandId },
//     image: product.images,
//     offers: {
//       "@type": "Offer",
//       priceCurrency: "YER",
//       price: product.salePrice ?? product.price,
//       availability: product.inStock
//         ? "https://schema.org/InStock"
//         : "https://schema.org/OutOfStock",
//     },
//     ...(product.rating
//       ? {
//           aggregateRating: {
//             "@type": "AggregateRating",
//             ratingValue: product.rating.average,
//             reviewCount: product.rating.count,
//           },
//         }
//       : {}),
//   };

//   return (
//    <Suspense fallback={<div className="container-lux py-20 text-center">{dict.common.loading}</div>}>
//     <PageShell wide>
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//       />

//       <Breadcrumbs
//         items={[
//           { label: dict.nav.home, href: "/" },
//           { label: dict.product.breadcrumb, href: "/shop" },
//           ...(category
//             ? [{ label: category.name[safe], href: `/category/${category.slug}` }]
//             : []),
//           { label: product.name[safe] },
//         ]}
//       />

//       <div id="product-top" className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
//         <ProductGallery
//           images={product.images}
//           name={product.name[safe]}
//           accent={category?.accent}
//         />
//         <ProductInfo product={product} />
//       </div>

//       <RelatedProducts products={related} />
//       <ReviewsSection reviews={product.reviews} />
//       <RecentlyViewed currentSlug={product.slug} />

//       <DemoNote message={dict.common.demoNote} className="mb-16" />
//       <StickyAddToCart product={product} />
//     </PageShell>
//    </Suspense>
//   );
// }


import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { PRODUCTS } from "@/lib/data/products";
import {
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/services/product.service";
import { getCategory } from "@/lib/data/categories";
import { getBrand } from "@/lib/data/brands";
import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductInfo } from "@/components/products/product-info";
import { RelatedProducts, RecentlyViewed } from "@/components/products/product-extras";
import { ReviewsSection } from "@/components/products/reviews-section";
import { StickyAddToCart } from "@/components/products/sticky-add-to-cart";
import { DemoNote } from "@/components/ui/demo-note";
import { Suspense } from "react";

export function generateStaticParams() {
  return PRODUCTS.flatMap((p) => [
    { locale: "ar", slug: p.slug },
    { locale: "en", slug: p.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const product = await getProductBySlug(slug);
  if (!product) return { title: dict.notFound.title };

  return {
    title: `${product.name[safe]} | ${dict.brand.nameEn}`,
    description: product.description[safe],
    alternates: { canonical: `/${safe}/product/${slug}` },
    openGraph: {
      type: "website",
      title: product.name[safe],
      description: product.description[safe],
      images: product.images.map((image) => ({ url: image })),
    },
  };
}

// 1. Move the async params handling and data fetching into a sub-component wrapped by Suspense
async function ProductContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const brand = getBrand(product.brandId);
  const category = getCategory(product.categoryId);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[safe],
    description: product.description[safe],
    sku: product.sku,
    brand: { "@type": "Brand", name: brand?.name[safe] ?? product.brandId },
    image: product.images,
    offers: {
      "@type": "Offer",
      priceCurrency: "YER",
      price: product.salePrice ?? product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    ...(product.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating.average,
            reviewCount: product.rating.count,
          },
        }
      : {}),
  };

  return (
    <PageShell wide>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: dict.nav.home, href: "/" },
          { label: dict.product.breadcrumb, href: "/shop" },
          ...(category
            ? [{ label: category.name[safe], href: `/category/${category.slug}` }]
            : []),
          { label: product.name[safe] },
        ]}
      />

      <div id="product-top" className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery
          images={product.images}
          name={product.name[safe]}
          accent={category?.accent}
        />
        <ProductInfo product={product} />
      </div>

      <RelatedProducts products={related} />
      <ReviewsSection reviews={product.reviews} />
      <RecentlyViewed currentSlug={product.slug} />

      <DemoNote message={dict.common.demoNote} className="mb-16" />
      <StickyAddToCart product={product} />
    </PageShell>
  );
}

// 2. The main page component just renders Suspense wrapping the content component
export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container-lux py-20 text-center">Loading...</div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}