"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Order } from "@/types";
import { createDemoOrder, type CreateOrderInput } from "@/lib/services/checkout.service";

/**
 * Demo order store — orders persist locally and appear in the account area.
 * Replaced by WooCommerce order endpoints later.
 */
export interface OrderState {
  orders: Order[];
  placeOrder: (input: CreateOrderInput) => Order;
  getById: (id: string) => Order | null;
  getByNumber: (number: string) => Order | null;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],

      placeOrder: (input) => {
        const seq = get().orders.length + 1;
        const order = createDemoOrder(input, seq);
        set({ orders: [order, ...get().orders] });
        return order;
      },

      getById: (id) => get().orders.find((o) => o.id === id || o.number === id) ?? null,

      getByNumber: (number) => get().orders.find((o) => o.number === number) ?? null,
    }),
    {
      name: "sp-orders",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
