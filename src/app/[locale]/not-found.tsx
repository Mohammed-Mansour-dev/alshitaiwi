"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { BrandLogo } from "@/components/layout/brand-logo";

export default function NotFound() {
  const { dict, href } = useI18n();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <BrandLogo />
      <Compass className="mt-10 size-12 text-sand-300" aria-hidden />
      <p className="heading-display mt-6 text-5xl text-brown-900 sm:text-6xl" aria-hidden>
        404
      </p>
      <h1 className="heading-display mt-2 text-2xl text-brown-900">
        {dict.notFound.title}
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-7 text-muted-500">
        {dict.notFound.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href("/")} className="btn-primary">
          {dict.notFound.backHome}
        </Link>
        <Link href={href("/shop")} className="btn-outline">
          {dict.nav.shop}
        </Link>
      </div>
    </div>
  );
}
