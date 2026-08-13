import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { PRODUCTS } from "@/lib/catalog";

import { CartProvider, useCart } from "./CartProvider";
import { CART_STORAGE_KEY } from "./storage";

const product = PRODUCTS[0];
const variant = product.variants.find((item) => item.stock > 3);

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}

afterEach(() => {
  window.localStorage.clear();
});

describe("CartProvider", () => {
  it("hydrates from localStorage and persists changes", async () => {
    expect(variant).toBeDefined();
    if (!variant) {
      return;
    }

    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        { productId: product.id, variantId: variant.id, qty: 1 },
      ]),
    );

    const { result } = renderHook(() => useCart(), { wrapper });

    await waitFor(() => {
      expect(result.current.ready).toBe(true);
    });
    expect(result.current.count).toBe(1);

    act(() => {
      result.current.add({
        productId: product.id,
        variantId: variant.id,
        qty: 1,
        maxQty: variant.stock,
      });
    });

    expect(result.current.count).toBe(2);
    expect(window.localStorage.getItem(CART_STORAGE_KEY)).toContain(variant.id);
  });

  it("supports setQty, remove and clear", async () => {
    expect(variant).toBeDefined();
    if (!variant) {
      return;
    }

    const { result } = renderHook(() => useCart(), { wrapper });
    await waitFor(() => {
      expect(result.current.ready).toBe(true);
    });

    act(() => {
      result.current.add({
        productId: product.id,
        variantId: variant.id,
        qty: 2,
        maxQty: variant.stock,
      });
    });

    act(() => {
      result.current.setQty(variant.id, 1, variant.stock);
    });
    expect(result.current.count).toBe(1);

    act(() => {
      result.current.remove(variant.id);
    });
    expect(result.current.items).toEqual([]);

    act(() => {
      result.current.add({
        productId: product.id,
        variantId: variant.id,
        qty: 1,
        maxQty: variant.stock,
      });
      result.current.clear();
    });
    expect(result.current.items).toEqual([]);
  });

  it("throws outside the provider", () => {
    expect(() => renderHook(() => useCart())).toThrow(
      /useCart must be used within CartProvider/,
    );
  });
});
