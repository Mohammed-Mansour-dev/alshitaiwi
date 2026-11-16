import type { CouponType } from "./promotion";
import type { LocalizedText } from "./localization";

export interface CartLineInput {
  productId: string;
  variationId?: string;
  quantity: number;
}

export interface CartLine {
  key: string;
  productId: string;
  variationId?: string;
  quantity: number;
  name: LocalizedText;
  slug: string;
  image: string;
  brandName: LocalizedText;
  volume?: string;
  /** Unit price actually charged (sale price if applicable). */
  unitPrice: number;
  /** Original unit price before sale (for strike-through display). */
  originalUnitPrice?: number;
  lineTotal: number;
  inStock: boolean;
}

export interface CartDiscount {
  code: string;
  type: CouponType;
  label: LocalizedText;
  amount: number;
}

export interface CartTotals {
  lines: CartLine[];
  subtotal: number;
  discountAmount: number;
  discount?: CartDiscount;
  shippingFee: number;
  freeShippingApplied: boolean;
  total: number;
  itemCount: number;
}
