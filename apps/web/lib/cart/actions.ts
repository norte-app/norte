import type { AddToCartInput, AddToCartResult, CartItem } from "./types";

export function addToCart(
  items: readonly CartItem[],
  input: AddToCartInput,
): { items: CartItem[]; result: AddToCartResult } {
  if (!input.variantId || input.qty < 1) {
    return { items: [...items], result: { ok: false, reason: "invalid" } };
  }
  if (input.maxQty <= 0) {
    return { items: [...items], result: { ok: false, reason: "sin-stock" } };
  }

  const existing = items.find((item) => item.variantId === input.variantId);
  if (existing && existing.qty >= input.maxQty) {
    return { items: [...items], result: { ok: false, reason: "max" } };
  }

  const nextQty = Math.min(input.maxQty, (existing?.qty ?? 0) + input.qty);

  if (existing) {
    return {
      items: items.map((item) =>
        item.variantId === input.variantId ? { ...item, qty: nextQty } : item,
      ),
      result: { ok: true },
    };
  }

  return {
    items: [
      ...items,
      {
        variantId: input.variantId,
        productId: input.productId,
        qty: nextQty,
      },
    ],
    result: { ok: true },
  };
}

export function setCartQty(
  items: readonly CartItem[],
  variantId: string,
  qty: number,
  maxQty: number,
): CartItem[] {
  if (qty <= 0) {
    return items.filter((item) => item.variantId !== variantId);
  }

  return items.map((item) =>
    item.variantId === variantId
      ? { ...item, qty: Math.min(maxQty, Math.floor(qty)) }
      : item,
  );
}

export function removeCartItem(
  items: readonly CartItem[],
  variantId: string,
): CartItem[] {
  return items.filter((item) => item.variantId !== variantId);
}
