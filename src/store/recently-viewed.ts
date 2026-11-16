"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const MAX_ITEMS = 8;

/** Recently viewed product ids (persisted, most recent first). */
export interface RecentlyViewedState {
  slugs: string[];
  track: (slug: string) => void;
  clear: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      slugs: [],
      track: (slug) =>
        set({ slugs: [slug, ...get().slugs.filter((s) => s !== slug)].slice(0, MAX_ITEMS) }),
      clear: () => set({ slugs: [] }),
    }),
    { name: "sp-recently-viewed", storage: createJSONStorage(() => localStorage) },
  ),
);
