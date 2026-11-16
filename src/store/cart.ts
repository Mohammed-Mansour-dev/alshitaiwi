"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLineInput, Coupon } from "@/types";
import { validateCoupon } from "@/lib/services/cart.service";

/**
 * Global cart state — persisted to localStorage so the cart survives
 * page refreshes (demo persistence until WooCommerce sessions exist).
 */
export interface CartState {
  items: CartLineInput[];
  couponCode: string | null;
  couponError: "invalid" | "min-subtotal" | null;
  miniCartOpen: boolean;
  addItem: (productId: string, variationId?: string, quantity?: number) => void;
  setQuantity: (productId: string, variationId: string | undefined, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  applyCoupon: (code: string, subtotal: number) => boolean;
  removeCoupon: () => void;
  getCoupon: () => Coupon | null;
  setMiniCartOpen: (open: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      couponError: null,
      miniCartOpen: false,

      addItem: (productId, variationId, quantity = 1) => {
        const items = [...get().items];
        const idx = items.findIndex(
          (i) => i.productId === productId && i.variationId === variationId,
        );
        if (idx >= 0) {
          items[idx] = { ...items[idx], quantity: items[idx].quantity + quantity };
        } else {
          items.push({ productId, variationId, quantity });
        }
        set({ items });
      },

      setQuantity: (productId, variationId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(`${productId}::${variationId ?? "-"}`);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.variationId === variationId
              ? { ...i, quantity }
              : i,
          ),
        });
      },

      removeItem: (key) => {
        set({ items: get().items.filter((i) => `${i.productId}::${i.variationId ?? "-"}` !== key) });
      },

      clear: () => set({ items: [], couponCode: null, couponError: null }),

      applyCoupon: (code, subtotal) => {
        const { coupon, error } = validateCoupon(code, subtotal);
        if (coupon) {
          set({ couponCode: coupon.code, couponError: null });
          return true;
        }
        set({ couponError: error ?? "invalid" });
        return false;
      },

      removeCoupon: () => set({ couponCode: null, couponError: null }),

      getCoupon: () => {
        const code = get().couponCode;
        if (!code) return null;
        const { coupon } = validateCoupon(code, Number.MAX_SAFE_INTEGER);
        return coupon ?? null;
      },

      setMiniCartOpen: (open) => set({ miniCartOpen: open }),
    }),
    {
      name: "sp-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
    },
  ),
);

/** Raw item count for header badge (cheap selector, no product lookups). */
export function useCartCount(): number {
  return useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
}
