"use client";

import { create } from "zustand";

/**
 * Coordinates the hero → header logo transition between the hero section
 * and the fixed header without prop drilling.
 */
export interface HeaderUiState {
  /** Whether the small header logo is revealed (after the hero flight). */
  logoVisible: boolean;
  setLogoVisible: (visible: boolean) => void;
}

export const useHeaderUiStore = create<HeaderUiState>((set) => ({
  logoVisible: true,
  setLogoVisible: (visible) => set({ logoVisible: visible }),
}));
