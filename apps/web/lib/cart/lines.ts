import type { Product, ProductVariant } from "@/lib/catalog";
import { getProductById } from "@/lib/catalog";

import type { CartItem } from "./types";

export type CartLine = {
  variantId: string;
  productId: string;
  qty: number;
  product: Product;
  variant: ProductVariant;
  lineTotal: number;
};

export function resolveCartLines(items: readonly CartItem[]): CartLine[] {
  const lines: CartLine[] = [];

  for (const item of items) {
    const product = getProductById(item.productId);
    const variant = product?.variants.find(
      (candidate) => candidate.id === item.variantId,
    );

    if (!product || !variant) {
      continue;
    }

    const qty = Math.min(Math.max(item.qty, 0), variant.stock);
    if (qty <= 0) {
      continue;
    }

    lines.push({
      variantId: item.variantId,
      productId: item.productId,
      qty,
      product,
      variant,
      lineTotal: variant.price * qty,
    });
  }

  return lines;
}

export function cartSubtotal(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}
