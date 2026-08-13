import Link from "next/link";

import type { Product } from "@/lib/catalog";

import { TrackViewItemList } from "../analytics/TrackViewItemList";
import { ProductGrid } from "../product/ProductGrid";

type ProductRailProps = {
  title: string;
  href: string;
  products: readonly Product[];
};

export function ProductRail({ title, href, products }: ProductRailProps) {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-14 lg:py-16">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-ink text-[1.25rem] uppercase tracking-[0.06em]">
          {title}
        </h2>
        <Link
          href={href}
          className="text-secondary hover:text-brand text-[12px] font-semibold"
        >
          Ver todo →
        </Link>
      </div>
      <TrackViewItemList name={title} products={products} />
      <ProductGrid products={products} columns="rail" />
    </section>
  );
}
