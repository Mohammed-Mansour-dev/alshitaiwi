import type {
  CartLine,
  CartTotals,
  Order,
  OrderAddress,
  OrderTimelineEvent,
} from "@/types";
import { DELIVERY_METHODS, PAYMENT_METHODS } from "@/lib/data/delivery";

/**
 * Checkout service — builds a demo order locally.
 *
 * INTEGRATION BOUNDARY: this is a frontend simulation. No real payments are
 * processed and no card data is collected. When WooCommerce is integrated,
 * `createOrder` will POST to the WooCommerce Checkout endpoint instead.
 */

const ORDER_TIMELINE_LABELS: Record<string, { ar: string; en: string }> = {
  pending: { ar: "تم استلام الطلب", en: "Order received" },
  processing: { ar: "قيد التجهيز", en: "Being prepared" },
  shipped: { ar: "تم الشحن", en: "Shipped" },
  delivered: { ar: "تم التوصيل", en: "Delivered" },
  cancelled: { ar: "ملغي", en: "Cancelled" },
};

export function buildOrderTimeline(status: Order["status"]): OrderTimelineEvent[] {
  const flow: Order["status"][] = ["pending", "processing", "shipped", "delivered"];
  const currentIndex = status === "cancelled" ? -1 : flow.indexOf(status);
  return flow.map((step, index) => ({
    status: step,
    label: ORDER_TIMELINE_LABELS[step],
    date: index <= currentIndex ? new Date().toISOString() : undefined,
    done: status === "cancelled" ? index === 0 : index <= currentIndex,
  }));
}

export interface CreateOrderInput {
  lines: CartLine[];
  totals: Omit<CartTotals, "lines">;
  address: OrderAddress;
  deliveryMethodId: string;
  paymentMethodId: string;
}

export function createDemoOrder(input: CreateOrderInput, seq: number): Order {
  const now = new Date();
  const payment = PAYMENT_METHODS.find((m) => m.id === input.paymentMethodId);
  const status: Order["status"] = "pending";
  const paymentStatus = payment?.id === "cod" ? "cod" : "unpaid";

  return {
    id: `order_${now.getTime()}_${seq}`,
    number: `SP-${now.getFullYear()}-${String(seq).padStart(4, "0")}`,
    createdAt: now.toISOString(),
    lines: input.lines,
    totals: input.totals,
    address: input.address,
    deliveryMethodId: input.deliveryMethodId,
    paymentMethodId: input.paymentMethodId,
    paymentStatus,
    status,
    timeline: buildOrderTimeline(status),
    couponCode: input.totals.discount?.code,
    isDemo: true,
  };
}

export function getDeliveryMethodName(id: string): { ar: string; en: string } | null {
  return DELIVERY_METHODS.find((m) => m.id === id)?.name ?? null;
}

export function getPaymentMethodName(id: string): { ar: string; en: string } | null {
  return PAYMENT_METHODS.find((m) => m.id === id)?.name ?? null;
}
