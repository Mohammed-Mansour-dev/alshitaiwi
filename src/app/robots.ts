import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Checkout and account internals should not be indexed.
        disallow: ["/ar/checkout", "/en/checkout", "/ar/account", "/en/account"],
      },
    ],
    sitemap: "https://alshitaiwiperfumes.com/sitemap.xml",
  };
}
