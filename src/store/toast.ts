"use client";

import { create } from "zustand";

export type ToastKind = "success" | "error" | "info";

export interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
}

let nextId = 1;

export interface ToastState {
  toasts: ToastItem[];
  push: (message: string, kind?: ToastKind) => void;
  dismiss: (id: number) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  push: (message, kind = "success") => {
    const id = nextId++;
    set({ toasts: [...get().toasts, { id, kind, message }] });
    // Auto dismiss handled by the ToastViewport component.
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

/** Convenience hook for pushing toasts from anywhere in client components. */
export function useToast() {
  return useToastStore((s) => s.push);
}
