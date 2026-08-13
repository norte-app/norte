import Link from "next/link";
import type { Product } from "@/lib/catalog";
import {
  formatPrice,
  getMinPrice,
  getProductColors,
  isLowStock,
  isOutOfStock,
  productHref,
} from "@/lib/catalog";

import { MediaPlaceholder } from "../ui/MediaPlaceholder";

export function ProductCard({ product }: { product: Product }) {
  const outOfStock = isOutOfStock(product);
  const lowStock = isLowStock(product);
  const colors = getProductColors(product);
  const price = getMinPrice(product);

  return (
    <article>
      <Link href={productHref(product)} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden">
          <MediaPlaceholder className="absolute inset-0" />
          {outOfStock ? (
            <div className="bg-surface-raised/55 absolute inset-0" />
          ) : null}
          {outOfStock ? (
            <span className="bg-ink text-surface-raised absolute bottom-2.5 left-2.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]">
              Sin stock
            </span>
          ) : null}
          {lowStock ? (
            <span className="bg-surface-raised text-warning absolute bottom-2.5 left-2.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]">
              Últimas unidades
            </span>
          ) : null}
        </div>
        <div className="pt-2.5">
          <p className="text-secondary text-[11px] font-medium uppercase tracking-[0.08em]">
            {product.brand}
          </p>
          <h3 className="text-ink group-hover:text-brand mt-1 text-[14px] font-semibold">
            {product.name}
          </h3>
          <p className="text-ink mt-1 text-[14px] font-semibold">
            {formatPrice(price)}
          </p>
        </div>
      </Link>
      {colors.length > 0 ? (
        <ul className="mt-2 flex gap-1.5" aria-label="Colores">
          {colors.map((color) => (
            <li key={color.slug}>
              <span
                className="border-surface-muted block size-3.5 rounded-full border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                <span className="sr-only">{color.name}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
