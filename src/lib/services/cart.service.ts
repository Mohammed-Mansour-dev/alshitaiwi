import type {
  CartLine,
  CartLineInput,
  CartTotals,
  Coupon,
  CouponType,
} from "@/types";
import { effectivePrice } from "@/types";
import { PRODUCTS } from "@/lib/data/products";
import { getBrand } from "@/lib/data/brands";
import { findCoupon } from "@/lib/data/coupons";
import { DELIVERY_METHODS } from "@/lib/data/delivery";
import { EXCHANGE_RATES } from "@/lib/utils/currency";

/**
 * Cart service — computes lines and totals from cart inputs.
 *
 * Pure client-side simulation over the demo catalogue. When WooCommerce
 * arrives, totals will come from the Store API / Checkout endpoint instead.
 */

export const FREE_SHIPPING_THRESHOLD = 75000;

export function buildLine(input: CartLineInput): CartLine | null {
  const product = PRODUCTS.find((p) => p.id === input.productId);
  if (!product) return null;
  const variation = product.variations?.find((x) => x.id === input.variationId);

  const originalUnit = variation ? variation.price : product.price;
  const salePrice = variation ? variation.salePrice : product.salePrice;
  const unitPrice = variation ? effectivePrice(variation as { price: number; salePrice?: number }) : effectivePrice(product);
  const inStock = variation ? variation.inStock : product.inStock;

  return {
    key: `${input.productId}::${input.variationId ?? "-"}`,
    productId: product.id,
    variationId: input.variationId,
    quantity: input.quantity,
    name: product.name,
    slug: product.slug,
    image: product.images[0],
    brandName: getBrand(product.brandId)?.name ?? { ar: product.brandId, en: product.brandId },
    volume: variation?.volume,
    unitPrice,
    originalUnitPrice: salePrice !== undefined ? originalUnit : undefined,
    lineTotal: unitPrice * input.quantity,
    inStock,
  };
}

export function buildLines(inputs: CartLineInput[]): CartLine[] {
  return inputs
    .map(buildLine)
    .filter((l): l is CartLine => l !== null && l.quantity > 0);
}

export function validateCoupon(
  code: string,
  subtotal: number,
): { coupon?: Coupon; error?: "invalid" | "min-subtotal" } {
  const coupon = findCoupon(code);
  if (!coupon) return { error: "invalid" };
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) return { error: "min-subtotal" };
  return { coupon };
}

export function couponDiscount(
  coupon: Coupon,
  subtotal: number,
  shippingFee: number,
): number {
  switch (coupon.type) {
    case "percent":
      return Math.round((subtotal * coupon.value) / 100);
    case "fixed":
      return Math.min(coupon.value, subtotal);
    case "free-shipping":
      return shippingFee;
    default:
      return 0;
  }
}

export interface TotalsInput {
  lines: CartLine[];
  shippingMethodId?: string;
  coupon?: Coupon | null;
}

export function calculateTotals({ lines, shippingMethodId, coupon }: TotalsInput): CartTotals {
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  const method =
    DELIVERY_METHODS.find((m) => m.id === shippingMethodId) ?? DELIVERY_METHODS[0];

  let shippingFee = method.fee;
  let freeShippingApplied = false;

  // Free-shipping coupon (applied before threshold rules).
  if (coupon?.type === "free-shipping" && subtotal >= (coupon.minSubtotal ?? 0)) {
    shippingFee = 0;
    freeShippingApplied = true;
  }

  // Threshold-based free shipping.
  if (!freeShippingApplied && method.freeAbove !== undefined && subtotal >= method.freeAbove) {
    shippingFee = 0;
    freeShippingApplied = true;
  }

  let discountAmount = 0;
  if (coupon && coupon.type !== "free-shipping" && subtotal >= (coupon.minSubtotal ?? 0)) {
    discountAmount = couponDiscount(coupon, subtotal, shippingFee);
  }

  const total = Math.max(0, subtotal - discountAmount) + shippingFee;

  return {
    lines,
    subtotal,
    discountAmount,
    discount: coupon
      ? {
          code: coupon.code,
          type: coupon.type,
          label: coupon.description,
          amount: discountAmount,
        }
      : undefined,
    shippingFee,
    freeShippingApplied,
    total,
    itemCount,
  };
}

/** Remaining amount (in base currency) for free shipping messaging. */
export function amountToFreeShipping(subtotal: number, methodId?: string): number | null {
  const method = DELIVERY_METHODS.find((m) => m.id === (methodId ?? "standard"));
  if (!method?.freeAbove) return null;
  const remaining = method.freeAbove - subtotal;
  return remaining > 0 ? remaining : null;
}

export const BASE_CURRENCY: string = EXCHANGE_RATES.base;
export type { CouponType };
