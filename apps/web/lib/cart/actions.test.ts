import { describe, expect, it } from "vitest";

import { addToCart, removeCartItem, setCartQty } from "./actions";
import type { CartItem } from "./types";

const item: CartItem = {
  productId: "prod_remera-oversize-cardal",
  variantId: "norte-rem-car-negro-m",
  qty: 1,
};

describe("addToCart", () => {
  it("adds a new line", () => {
    const next = addToCart([], { ...item, qty: 2, maxQty: 10 });
    expect(next.result).toEqual({ ok: true });
    expect(next.items).toEqual([{ ...item, qty: 2 }]);
  });

  it("increments an existing line up to max", () => {
    const next = addToCart([item], {
      ...item,
      qty: 3,
      maxQty: 4,
    });
    expect(next.result).toEqual({ ok: true });
    expect(next.items[0]?.qty).toBe(4);
  });

  it("rejects invalid qty, no stock and maxed lines", () => {
    expect(addToCart([], { ...item, qty: 0, maxQty: 4 }).result).toEqual({
      ok: false,
      reason: "invalid",
    });
    expect(
      addToCart([], { ...item, variantId: "", qty: 1, maxQty: 4 }).result,
    ).toEqual({ ok: false, reason: "invalid" });
    expect(addToCart([], { ...item, qty: 1, maxQty: 0 }).result).toEqual({
      ok: false,
      reason: "sin-stock",
    });
    expect(
      addToCart([{ ...item, qty: 4 }], { ...item, qty: 1, maxQty: 4 }).result,
    ).toEqual({ ok: false, reason: "max" });
  });
});

describe("setCartQty and removeCartItem", () => {
  it("updates qty, removes at zero and ignores other lines", () => {
    const other: CartItem = {
      productId: "prod_gorro-de-lana-salto",
      variantId: "norte-acc-sal-negro-unico",
      qty: 2,
    };
    const updated = setCartQty([item, other], item.variantId, 3, 10);
    expect(
      updated.find((entry) => entry.variantId === item.variantId)?.qty,
    ).toBe(3);
    expect(setCartQty([item], item.variantId, 0, 10)).toEqual([]);
    expect(removeCartItem([item, other], item.variantId)).toEqual([other]);
  });

  it("floors qty and caps at max", () => {
    expect(setCartQty([item], item.variantId, 2.9, 2)[0]?.qty).toBe(2);
  });
});
