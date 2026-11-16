"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { useI18n } from "@/providers/i18n-provider";
import { useCartStore } from "@/store/cart";
import { useToast } from "@/store/toast";
import { Price } from "@/components/ui/price";
import { SmartImage } from "@/components/ui/smart-image";
import { usePathname } from "next/navigation";

/**
 * Sticky add-to-cart bar shown on mobile once the main info panel scrolls
 * out of view (IntersectionObserver against the product header).
 */
export function StickyAddToCart({ product }: { product: Product }) {  const { dict, text } = useI18n();
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToast();
  const pathname = usePathname();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("product-top");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.boundingClientRect.bottom < 0),
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  if (!visible) return null;

  const variation = product.variations?.find((v) => v.inStock) ?? product.variations?.[0];
  const price = variation ? (variation.salePrice ?? variation.price) : (product.salePrice ?? product.price);

  return (
    <div className="fixed inset-x-0 bottom-0 z-70 border-t border-line bg-sand-50/95 px-4 py-3 shadow-[0_-8px_24px_rgba(39,34,31,0.12)] backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-10 shrink-0 overflow-hidden">
          <SmartImage src={product.images[0]} alt="" fill sizes="40px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium">{text(product.name)}</p>
          <Price amount={price} size="sm" />
        </div>
        <button
          type="button"
          disabled={!product.inStock}
          onClick={() => {
            addItem(product.id, variation?.id, 1);
            toast(dict.toasts.addedToCart, "success");
          }}
          className="btn-primary !px-4 !py-2.5 text-xs"
        >
          <ShoppingBag className="size-4" />
          {dict.product.stickyAdd}
        </button>
      </div>
    </div>
  );
}
