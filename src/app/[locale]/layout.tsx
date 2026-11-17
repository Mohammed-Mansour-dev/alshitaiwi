import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { LOCALES, isLocale, localeDirection, type Locale } from "@/types";
import { getDictionary } from "@/lib/localization";
import { I18nProvider } from "@/providers/i18n-provider";
import { AppProviders } from "@/providers/app-providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  const base = "https://alshitaiwiperfumes.com";

  return {
    metadataBase: new URL(base),
    title: {
      default: dict.meta.home.title,
      template: `%s`,
    },
    description: dict.meta.home.description,
    openGraph: {
      type: "website",
      siteName: dict.brand.nameEn,
      title: dict.meta.home.title,
      description: dict.meta.home.description,
      locale: safe === "ar" ? "ar_YE" : "en_US",
      images: [{ url: "/images/banners/hero-poster.jpg", width: 1600, height: 900 }],
    },
    icons: { icon: "/favicon.svg" },
    alternates: {
      canonical: `/${safe}`,
      languages: { ar: "/ar", en: "/en" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const safe: Locale = locale;
  const dict = getDictionary(safe);
  const dir = localeDirection(safe);

  return (
    <html
      lang={safe}
      dir={dir}
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col bg-sand-100 pb-[calc(4rem+env(safe-area-inset-bottom))] text-brown-900 xl:pb-0">
        <I18nProvider locale={safe} dict={dict}>
          <AppProviders>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-100 focus:bg-brown-900 focus:px-4 focus:py-2 focus:text-sand-50"
            >
              {dict.common.skipToContent}
            </a>
            {/* The header is fully static (no URL-data hooks) and renders
                inside the prerendered shell. */}
            <Header />
            <main id="main-content" className="flex-1 pt-[100px] sm:pt-[108px] xl:pt-[153px]">
              {children}
            </main>
            <Footer />
          </AppProviders>
        </I18nProvider>
      </body>
    </html>
  );
}
