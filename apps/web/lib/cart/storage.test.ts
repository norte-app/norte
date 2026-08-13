import { afterEach, describe, expect, it } from "vitest";

import { CART_STORAGE_KEY, readCart, writeCart } from "./storage";

afterEach(() => {
  window.localStorage.clear();
});

describe("cart storage", () => {
  it("round-trips valid items and floors qty", () => {
    writeCart([
      {
        productId: "prod_a",
        variantId: "var_a",
        qty: 2.8,
      },
    ]);

    expect(readCart()).toEqual([
      { productId: "prod_a", variantId: "var_a", qty: 2 },
    ]);
  });

  it("returns empty on missing, invalid JSON or malformed items", () => {
    expect(readCart()).toEqual([]);

    window.localStorage.setItem(CART_STORAGE_KEY, "{nope");
    expect(readCart()).toEqual([]);

    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ items: [] }),
    );
    expect(readCart()).toEqual([]);

    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        { productId: "a", variantId: "b", qty: 0 },
        { productId: "a", variantId: "b" },
        { productId: 1, variantId: "b", qty: 1 },
        { productId: "ok", variantId: "ok", qty: 1 },
      ]),
    );
    expect(readCart()).toEqual([{ productId: "ok", variantId: "ok", qty: 1 }]);
  });
});
