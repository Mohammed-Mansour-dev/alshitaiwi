import { useI18n } from "@/providers/i18n-provider";
import Image from "next/image";
import Link from "next/link";
import type { Banner } from "@/types";
import { ArrowUpRight } from "lucide-react";

const SelectedProducts = ({ banners }: { banners: Banner[] }) => {
  const { dict, href, text, locale } = useI18n();

  const selectedBanners = banners;

  return (
    <section
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      aria-label={locale === "ar" ? "قصص العطور" : "Fragrance stories"}
    >
      {selectedBanners.map((banner, index) => (
        <Link
          key={banner.id}
          href={href(banner.href ?? "/shop")}
          className="group border border-line relative min-h-[460px] overflow-hidden bg-[#27221f] sm:min-h-[540px]"
        >
          <Image
            src={banner.image}
            alt={text(banner.title)}
            fill
            sizes="( 100vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-t from-[#181513]/80 via-[#181513]/10 to-transparent" /> */}
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
          
            <h3 className="mt-3 max-w-md text-center font-display text-3xl sm:text-4xl">
              {text(banner.title)}
            </h3>
          </div>
        </Link>
      ))}
    </section>
  );
};

export default SelectedProducts;
