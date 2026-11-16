import type { PaymentOption, ShippingOption } from "@/types";

/**
 * DEMO delivery methods — fees and ETAs are placeholder values pending
 * confirmation by the business.
 */
export const DELIVERY_METHODS: ShippingOption[] = [
  {
    id: "standard",
    name: { ar: "التوصيل العادي", en: "Standard delivery" },
    description: {
      ar: "توصيل إلى باب المنزل خلال المدة التقديرية",
      en: "Door-to-door delivery within the estimated time",
    },
    fee: 2500,
    freeAbove: 75000,
    etaDays: { min: 1, max: 7 },
  },
  {
    id: "express",
    name: { ar: "التوصيل السريع", en: "Express delivery" },
    description: {
      ar: "أولوية في التجهيز والشحن داخل المدن الرئيسية",
      en: "Priority processing and shipping within main cities",
    },
    fee: 6000,
    freeAbove: 120000,
    etaDays: { min: 1, max: 2 },
  },
  {
    id: "local-aden",
    name: { ar: "توصيل محلي - عدن", en: "Local delivery - Aden" },
    description: { ar: "توصيل من فرع عدن خلال نفس اليوم أو اليوم التالي", en: "Aden branch delivery, same or next day" },
    fee: 1500,
    etaDays: { min: 0, max: 1 },
  },
  {
    id: "local-sanaa",
    name: { ar: "توصيل محلي - صنعاء", en: "Local delivery - Sana'a" },
    description: { ar: "توصيل من فرع صنعاء خلال نفس اليوم أو اليوم التالي", en: "Sana'a branch delivery, same or next day" },
    fee: 1500,
    etaDays: { min: 0, max: 1 },
  },
  {
    id: "cargo-al-maqtari",
    name: { ar: "المقطري للنقل", en: "Al-Maqtari Cargo" },
    description: { ar: "شحن بين المحافظات - من يوم إلى 3 أيام عمل", en: "Inter-governorate cargo - 1 to 3 business days" },
    fee: 3500,
    etaDays: { min: 1, max: 3 },
  },
  {
    id: "cargo-al-jawal",
    name: { ar: "الجوال للنقل", en: "Al-Jawal Cargo" },
    description: { ar: "شحن بين المحافظات - من يوم إلى 3 أيام عمل", en: "Inter-governorate cargo - 1 to 3 business days" },
    fee: 4000,
    etaDays: { min: 1, max: 3 },
  },
  {
    id: "cargo-al-mikhlafi",
    name: { ar: "المخلافي للنقل", en: "Al-Mikhlafi Cargo" },
    description: { ar: "شحن بين المحافظات - من يوم إلى 3 أيام عمل", en: "Inter-governorate cargo - 1 to 3 business days" },
    fee: 4500,
    etaDays: { min: 1, max: 3 },
  },
];

/** Direct courier for Aden/Sana'a; inter-governorate carriers elsewhere. */
export function deliveryOptionsFor(governorate: string) {
  if (!governorate) return [];
  const localId = governorate === "aden" ? "local-aden" : governorate === "sanaa" ? "local-sanaa" : null;
  if (localId) return DELIVERY_METHODS.filter((method) => method.id === localId);
  return DELIVERY_METHODS.filter((method) => method.id.startsWith("cargo-"));
}

/** DEMO payment options — Cash on Delivery is a demo-only choice pending
 * business confirmation. No real payment processing exists. */
export const PAYMENT_METHODS: PaymentOption[] = [
  {
    id: "cod",
    name: { ar: "الدفع عند الاستلام", en: "Cash on delivery" },
    description: {
      ar: "ادفع نقداً عند وصول الطلب — خيار تجريبي بانتظار التأكيد",
      en: "Pay cash when the order arrives — demo option pending confirmation",
    },
    isPlaceholder: true,
  },
];
