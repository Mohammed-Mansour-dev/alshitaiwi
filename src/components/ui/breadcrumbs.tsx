"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

export interface Crumb {
  label: string;
  href?: string;
}

/** Accessible breadcrumb trail (RTL-aware chevrons). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { locale, dict } = useI18n();
  const rtl = locale === "ar";

  return (
    <nav aria-label={dict.common.skipToContent === "" ? "breadcrumb" : "breadcrumb"}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-500">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <span aria-hidden className="text-sand-300">
                {rtl ? <ChevronRight className="size-3" /> : <ChevronLeft className="size-3" />}
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-gold-500">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-brown-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
