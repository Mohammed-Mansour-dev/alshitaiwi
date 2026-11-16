import { Star } from "lucide-react";
import { cn } from "@/lib/utils/format";

interface RatingStarsProps {
  value: number;
  className?: string;
  size?: "sm" | "md";
}

/** Renders a 5-star rating (demo data driven). */
export function RatingStars({ value, className, size = "sm" }: RatingStarsProps) {
  const dim = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${value} / 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(dim, i <= Math.round(value) ? "fill-gold-400 text-gold-400" : "text-sand-300")}
        />
      ))}
    </span>
  );
}
