import type { CartItem } from "./types";

export const CART_STORAGE_KEY = "norte.cart.v1";

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Partial<CartItem>;
  return (
    typeof item.variantId === "string" &&
    typeof item.productId === "string" &&
    typeof item.qty === "number" &&
    Number.isFinite(item.qty) &&
    item.qty > 0
  );
}

export function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isCartItem).map((item) => ({
      variantId: item.variantId,
      productId: item.productId,
      qty: Math.floor(item.qty),
    }));
  } catch {
    return [];
  }
}

export function writeCart(items: readonly CartItem[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}
