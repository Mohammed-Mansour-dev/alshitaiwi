"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/providers/i18n-provider";
import { cn } from "@/lib/utils/format";

/**
 * Brand logo.
 *
 * Official vector artwork supplied with the store plan.
 */
export function BrandLogo({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  const { locale } = useI18n();
  return (
    <Image
      src="/logos/logo.svg"
      alt={locale === "ar" ? "الشيتيوي للعطور" : "Al-Shitaiwi Perfumes"}
      width={180}
      height={68}
      priority
      className={cn("h-10 w-auto object-contain sm:h-11", className)}
    />
  );
}

/** Logo link wrapper. */
export function LogoLink({ variant, className }: { variant?: "dark" | "light"; className?: string }) {
  const { dict, href } = useI18n();
  return (
    <Link href={href("/")} aria-label={dict.nav.home} className={cn("inline-flex", className)}>
      <BrandLogo variant={variant} />
    </Link>
  );
}
