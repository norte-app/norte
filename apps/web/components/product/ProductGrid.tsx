import type { Product } from "@/lib/catalog";

import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: readonly Product[];
  columns?: "listing" | "rail";
};

export function ProductGrid({
  products,
  columns = "listing",
}: ProductGridProps) {
  const layout =
    columns === "rail"
      ? "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      : "grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6";

  return (
    <ul className={layout}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
