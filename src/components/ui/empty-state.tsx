"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

/** Reusable empty state with an optional CTA. */
export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref,
  icon,
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  icon?: React.ReactNode;
}) {
  const { href } = useI18n();

  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center">
      {icon ?? <Search className="size-10 text-sand-300" aria-hidden />}
      <p className="heading-display text-xl">{title}</p>
      <p className="max-w-sm text-sm text-muted-500">{description}</p>
      {ctaLabel && ctaHref && (
        <Link href={href(ctaHref)} className="btn-primary mt-2">
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
