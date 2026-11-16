import type { LocalizedText } from "./localization";

export type CouponType = "percent" | "fixed" | "free-shipping";

export interface Coupon {
  code: string;
  type: CouponType;
  /** percent: 0-100 · fixed: amount in base currency. */
  value: number;
  minSubtotal?: number;
  description: LocalizedText;
  /** Demo coupons only until WooCommerce manages real coupons. */
  isDemo: true;
}

export interface Offer {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  productIds: string[];
  endDate?: string;
  image?: string;
  accent?: string;
}
