import type { ReactNode } from "react";
import { cn } from "@/lib/utils/format";

/**
 * Wraps standard (non-hero) pages: offsets the fixed header and provides
 * the page container. Hero pages opt out of the offset.
 */
export function PageShell({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 pb-20 pt-0 sm:px-6 lg:px-10",
        wide ? "max-w-[1600px]" : "max-w-7xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
