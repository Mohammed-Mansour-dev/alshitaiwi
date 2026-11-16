import type { LocalizedText } from "./localization";
import type { CartLine, CartTotals } from "./cart";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "unpaid" | "cod" | "paid";

export interface OrderAddress {
  fullName: string;
  phone: string;
  email?: string;
  country: string;
  city: string;
  district: string;
  street: string;
  building: string;
  notes?: string;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  label: LocalizedText;
  /** ISO date string; undefined means "not reached yet". */
  date?: string;
  done: boolean;
}

export interface Order {
  id: string;
  /** Human-friendly order number, e.g. SP-2026-0001 */
  number: string;
  createdAt: string;
  lines: CartLine[];
  totals: Omit<CartTotals, "lines">;
  address: OrderAddress;
  deliveryMethodId: string;
  paymentMethodId: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  timeline: OrderTimelineEvent[];
  couponCode?: string;
  /** Demo orders are generated locally until WooCommerce manages orders. */
  isDemo: true;
}

export const ORDER_STATUS_ORDER: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
];
