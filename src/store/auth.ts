"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Customer, CustomerAddress } from "@/types";
import { createMockCustomer, mockLogin } from "@/lib/services/customer.service";

/**
 * Mock auth state — stored in localStorage only. Any credentials create a
 * demo session. Replaced by WooCommerce authentication later.
 */
export interface AuthState {
  user: Customer | null;
  login: (email: string, name?: string) => Customer;
  register: (input: { name: string; email: string; phone?: string }) => Customer;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<Customer, "name" | "email" | "phone">>) => void;
  addAddress: (address: Omit<CustomerAddress, "id">) => void;
  updateAddress: (id: string, patch: Partial<Omit<CustomerAddress, "id">>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,

      login: (email, name) => {
        const user = mockLogin(email, name);
        set({ user });
        return user;
      },

      register: (input) => {
        const user = createMockCustomer(input);
        set({ user });
        return user;
      },

      logout: () => set({ user: null }),

      updateProfile: (patch) => {
        const user = get().user;
        if (!user) return;
        set({ user: { ...user, ...patch } });
      },

      addAddress: (address) => {
        const user = get().user;
        if (!user) return;
        const id = `addr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const isFirst = user.addresses.length === 0;
        const addresses = [
          ...user.addresses.map((a) => ({ ...a, isDefault: isFirst ? false : a.isDefault })),
          { ...address, id, isDefault: isFirst ? true : (address.isDefault ?? false) },
        ];
        set({ user: { ...user, addresses } });
      },

      updateAddress: (id, patch) => {
        const user = get().user;
        if (!user) return;
        set({
          user: {
            ...user,
            addresses: user.addresses.map((a) => (a.id === id ? { ...a, ...patch } : a)),
          },
        });
      },

      deleteAddress: (id) => {
        const user = get().user;
        if (!user) return;
        const remaining = user.addresses.filter((a) => a.id !== id);
        if (remaining.length && !remaining.some((a) => a.isDefault)) {
          remaining[0] = { ...remaining[0], isDefault: true };
        }
        set({ user: { ...user, addresses: remaining } });
      },

      setDefaultAddress: (id) => {
        const user = get().user;
        if (!user) return;
        set({
          user: {
            ...user,
            addresses: user.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
          },
        });
      },
    }),
    {
      name: "sp-auth",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
