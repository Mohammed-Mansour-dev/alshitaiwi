import type { LocalizedText } from "./localization";

export interface ShippingOption {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  /** Fee in base currency; 0 means free. */
  fee: number;
  /** Free shipping applies above this subtotal (base currency), if set. */
  freeAbove?: number;
  etaDays: { min: number; max: number };
}

export interface PaymentOption {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  /** Placeholder methods until WooCommerce + the business confirm options. */
  isPlaceholder: true;
}
