"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { cn } from "@/lib/utils/format";

/**
 * Horizontal draggable carousel with prev/next buttons, touch support and
 * correct RTL behavior (scroll direction flips in RTL automatically).
 */
export function HorizontalCarousel({
  children,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  ariaLabel: string;
}) {
  const { locale } = useI18n();
  const rtl = locale === "ar";
  const scroller = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const amount = el.clientWidth * 0.7;
    el.scrollBy({ left: dir * amount * (rtl ? -1 : 1), behavior: "smooth" });
  };

  return (
    <div className={cn("relative", className)}>
      <div
        ref={scroller}
        role="region"
        aria-label={ariaLabel}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        style={{ cursor: "grab" }}
      >
        {children}
      </div>

      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="previous"
          className="flex size-11 items-center justify-center border border-brown-900/25 text-brown-900 transition-colors hover:bg-brown-900 hover:text-sand-50"
        >
          <ChevronLeft className="size-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="next"
          className="flex size-11 items-center justify-center border border-brown-900/25 text-brown-900 transition-colors hover:bg-brown-900 hover:text-sand-50"
        >
          <ChevronRight className="size-5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
