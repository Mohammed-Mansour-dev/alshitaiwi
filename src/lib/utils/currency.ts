import type { CurrencyCode, CurrencyInfo, ExchangeRates, Locale } from "@/types";

/**
 * DEMO exchange rates.
 *
 * All stored product prices are in the BASE currency (YER). One base unit is
 * worth `rates[code]` units of that currency. These values are placeholders
 * for development only — WooCommerce will control real currencies later.
 */
export const EXCHANGE_RATES: ExchangeRates = {
  base: "YER",
  rates: {
    YER: 1,
    SAR: 0.0071,
    USD: 0.0019,
  },
  isDemo: true,
};

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  YER: {
    code: "YER",
    symbols: { ar: "ر.ي", en: "YER" },
    symbolPosition: "suffix",
    fractionDigits: 0,
  },
  SAR: {
    code: "SAR",
    symbols: { ar: "ر.س", en: "SAR" },
    symbolPosition: "suffix",
    fractionDigits: 2,
  },
  USD: {
    code: "USD",
    symbols: { ar: "$", en: "$" },
    symbolPosition: "prefix",
    fractionDigits: 2,
  },
};

/** Converts an amount between currencies via the base currency. */
export function convertPrice(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
): number {
  if (from === to) return amount;
  const base = EXCHANGE_RATES.base;
  const inBase = from === base ? amount : amount / EXCHANGE_RATES.rates[from];
  return to === base ? inBase : inBase * EXCHANGE_RATES.rates[to];
}

export interface FormatPriceOptions {
  /** Currency the raw amount is stored in (defaults to base). */
  from?: CurrencyCode;
  /** Currency to display. */
  to: CurrencyCode;
  locale: Locale;
}

/**
 * Central currency formatter.
 * Components must always display prices through this utility — never hardcode
 * currency symbols or manual conversion.
 */
export function formatPrice(amount: number, options: FormatPriceOptions): string {
  const { from = EXCHANGE_RATES.base, to, locale } = options;
  const info = CURRENCIES[to];
  const converted = convertPrice(amount, from, to);

  const nf = new Intl.NumberFormat(locale === "ar" ? "ar" : "en", {
    numberingSystem: "latn",
    minimumFractionDigits: to === EXCHANGE_RATES.base ? 0 : info.fractionDigits,
    maximumFractionDigits: to === EXCHANGE_RATES.base ? 0 : info.fractionDigits,
  });

  const formatted = nf.format(converted);
  const symbol = info.symbols[locale];
  return info.symbolPosition === "prefix"
    ? `${symbol}${formatted}`
    : `${formatted} ${symbol}`;
}

/** Converts an amount into the display currency (unformatted). */
export function priceIn(
  amount: number,
  from: CurrencyCode | undefined,
  to: CurrencyCode,
): number {
  return convertPrice(amount, from ?? EXCHANGE_RATES.base, to);
}
