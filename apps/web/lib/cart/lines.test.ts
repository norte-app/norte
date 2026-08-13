import { describe, expect, it } from "vitest";

import { PRODUCTS } from "@/lib/catalog";

import { cartSubtotal, resolveCartLines } from "./lines";

const product = PRODUCTS[0];
const variant = product.variants.find((item) => item.stock > 2);

describe("resolveCartLines", () => {
  it("hydrates known items and computes line totals", () => {
    expect(variant).toBeDefined();
    if (!variant) {
      return;
    }

    const lines = resolveCartLines([
      { productId: product.id, variantId: variant.id, qty: 2 },
    ]);

    expect(lines).toHaveLength(1);
    expect(lines[0]?.product.id).toBe(product.id);
    expect(lines[0]?.lineTotal).toBe(variant.price * 2);
  });

  it("drops unknown products, unknown variants and empty qty", () => {
    expect(
      resolveCartLines([
        { productId: "missing", variantId: "missing", qty: 1 },
        { productId: product.id, variantId: "missing", qty: 1 },
        { productId: product.id, variantId: product.variants[0].id, qty: 0 },
      ]),
    ).toEqual([]);
  });

  it("caps qty at available stock", () => {
    const low = product.variants.find((item) => item.stock === 2);
    expect(low).toBeDefined();
    if (!low) {
      return;
    }

    const [line] = resolveCartLines([
      { productId: product.id, variantId: low.id, qty: 9 },
    ]);
    expect(line?.qty).toBe(2);
    expect(line?.lineTotal).toBe(low.price * 2);
  });
});

describe("cartSubtotal", () => {
  it("sums line totals", () => {
    expect(variant).toBeDefined();
    if (!variant) {
      return;
    }

    const lines = resolveCartLines([
      { productId: product.id, variantId: variant.id, qty: 2 },
    ]);
    expect(cartSubtotal(lines)).toBe(variant.price * 2);
    expect(cartSubtotal([])).toBe(0);
  });
});
