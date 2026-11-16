import type { Product } from "@/types";
import { ProductCard } from "./product-card";
import { StaggerGroup } from "@/components/animations/motion";
import { cn } from "@/lib/utils/format";

interface ProductGridProps {
  products: Product[];
  className?: string;
  columns?: 2 | 3 | 4;
}

/** Responsive product grid with staggered entrance animation. */
export function ProductGrid({ products, className, columns = 4 }: ProductGridProps) {
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <StaggerGroup
      className={cn("grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-x-4", cols, className)}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </StaggerGroup>
  );
}
