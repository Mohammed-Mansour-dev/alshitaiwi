import type { Coupon } from "@/types";

/**
 * DEMO COUPONS — validated locally in the cart until WooCommerce manages
 * real coupons. Never claim these are official store promotions.
 */
export const COUPONS: Coupon[] = [
  {
    code: "WELCOME10",
    type: "percent",
    value: 10,
    description: { ar: "خصم 10% على طلبك", en: "10% off your order" },
    isDemo: true,
  },
  {
    code: "SHITAIWI15",
    type: "percent",
    value: 15,
    minSubtotal: 50000,
    description: { ar: "خصم 15% على الطلبات فوق 50,000 ر.ي", en: "15% off orders above 50,000 YER" },
    isDemo: true,
  },
  {
    code: "OUD5000",
    type: "fixed",
    value: 5000,
    minSubtotal: 40000,
    description: { ar: "خصم 5,000 ر.ي على الطلبات فوق 40,000 ر.ي", en: "5,000 YER off orders above 40,000 YER" },
    isDemo: true,
  },
  {
    code: "FREESHIP",
    type: "free-shipping",
    value: 0,
    minSubtotal: 30000,
    description: { ar: "توصيل مجاني على الطلبات فوق 30,000 ر.ي", en: "Free shipping on orders above 30,000 YER" },
    isDemo: true,
  },
];

export function findCoupon(code: string): Coupon | undefined {
  return COUPONS.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
}
