"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/format";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  ariaLabel?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  ariaLabel,
}: QuantityStepperProps) {
  const btn =
    "flex items-center justify-center text-brown-900 transition-colors hover:text-gold-500 disabled:opacity-30 disabled:hover:text-brown-900";
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div
      className={cn(
        "inline-flex items-center border border-line bg-sand-50",
        size === "sm" ? "gap-0.5" : "gap-1",
      )}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={cn(btn, dim)}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="decrease quantity"
      >
        <Minus className="size-3.5" />
      </button>
      <span
        className={cn("min-w-8 text-center font-medium tabular-nums", size === "sm" ? "text-sm" : "")}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={cn(btn, dim)}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="increase quantity"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
