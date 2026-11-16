"use client";

import { type ReactNode } from "react";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { MiniCartDrawer } from "@/components/cart/mini-cart-drawer";

/**
 * Global client providers:
 * - Native browser scrolling remains in control; GSAP animations are scoped
 *   to their components and use ScrollTrigger where needed.
 * - Toast notifications viewport.
 * - Mini cart drawer (global, opened from the header).
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToastViewport />
      <MiniCartDrawer />
    </>
  );
}
