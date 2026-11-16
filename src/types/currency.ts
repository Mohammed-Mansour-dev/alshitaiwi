/**
 * Currency architecture.
 *
 * Product prices are stored in the store's BASE currency only. Displayed
 * prices are converted + formatted through src/lib/utils/currency.ts using
 * demo exchange rates. When WooCommerce takes over, it will control the
 * enabled currencies, rates and formatting — components must never hardcode
 * currency symbols.
 */

export const CURRENCY_CODES = ["YER", "SAR", "USD"] as const;

export type CurrencyCode = (typeof CURRENCY_CODES)[number];

/** Symbol/label per locale — provided by data layer, never hardcoded in UI. */
export interface CurrencySymbols {
  ar: string;
  en: string;
}

export interface CurrencyInfo {
  code: CurrencyCode;
  symbols: CurrencySymbols;
  /** Whether the symbol is printed before (USD) or after (YER, SAR) the amount. */
  symbolPosition: "prefix" | "suffix";
  /** Typical number of decimal fraction digits. */
  fractionDigits: 0 | 2;
}

export interface ExchangeRates {
  /** The currency product prices are stored in. */
  base: CurrencyCode;
  /** How many units of each currency equal ONE unit of the base currency. */
  rates: Record<CurrencyCode, number>;
  /** Demo data flag — real rates must come from the backend later. */
  isDemo: true;
}
