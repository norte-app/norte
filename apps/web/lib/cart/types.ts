export type CartItem = {
  variantId: string;
  productId: string;
  qty: number;
};

export type AddToCartInput = {
  productId: string;
  variantId: string;
  qty: number;
  maxQty: number;
};

export type AddToCartResult =
  | { ok: true }
  | { ok: false; reason: "sin-stock" | "max" | "invalid" };
