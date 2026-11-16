"use client";

import { formatPrice } from "@/lib/utils/currency";
import { useCurrencyStore } from "@/store/currency";
import { EXCHANGE_RATES } from "@/lib/utils/currency";
import { useI18n } from "@/providers/i18n-provider";
import { cn } from "@/lib/utils/format";

interface PriceProps {
  /** Amount in the store base currency (as stored in product data). */
  amount: number;
  /** Optional original amount for a strike-through "was" price. */
  compareAmount?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Central price display. Reads the active currency from the global store and
 * formats via the currency utility — never hardcode symbols elsewhere.
 * `suppressHydrationWarning` absorbs the SSR default-currency vs persisted
 * preference difference; values re-render right after hydration.
 */
export function Price({ amount, compareAmount, className, size = "md" }: PriceProps) {
  const { locale } = useI18n();
  const currency = useCurrencyStore((s) => s.currency);

  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  } as const;

  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("font-semibold tracking-wide", sizes[size])} suppressHydrationWarning>
        {formatPrice(amount, { from: EXCHANGE_RATES.base, to: currency, locale })}
      </span>
      {compareAmount !== undefined && compareAmount > amount && (
        <span
          className={cn("text-muted-500 line-through", size === "lg" ? "text-sm" : "text-xs")}
          suppressHydrationWarning
        >
          {formatPrice(compareAmount, { from: EXCHANGE_RATES.base, to: currency, locale })}
        </span>
      )}
    </span>
  );
}
