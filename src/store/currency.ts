"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CurrencyCode } from "@/types";
import { EXCHANGE_RATES } from "@/lib/utils/currency";

/** Display currency preference (persisted). Base currency is the fallback. */
export interface CurrencyState {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: EXCHANGE_RATES.base,
      setCurrency: (code) => set({ currency: code }),
    }),
    { name: "sp-currency", storage: createJSONStorage(() => localStorage) },
  ),
);
