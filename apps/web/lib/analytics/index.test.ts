import { afterEach, describe, expect, it } from "vitest";

import { PRODUCTS } from "@/lib/catalog";

import {
  toAnalyticsItem,
  track,
  trackAddToCart,
  trackBeginCheckout,
  trackRemoveFromCart,
  trackViewCart,
  trackViewItem,
  trackViewItemList,
} from "./index";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

afterEach(() => {
  (window as DataLayerWindow).dataLayer = [];
});

describe("toAnalyticsItem", () => {
  it("maps catalog fields", () => {
    const product = PRODUCTS[0];
    expect(toAnalyticsItem(product, 2, 1290)).toEqual({
      item_id: product.id,
      item_name: product.name,
      price: 1290,
      quantity: 2,
      item_category: "Remeras",
    });
  });
});

describe("track helpers", () => {
  it("pushes ecommerce events to dataLayer", () => {
    const product = PRODUCTS[0];

    trackViewItemList("Novedades", [product]);
    trackViewItem(product);
    trackAddToCart(product, 1, 1290);
    trackRemoveFromCart(product, 1);
    trackViewCart(1290, [toAnalyticsItem(product)]);
    trackBeginCheckout(1290, [toAnalyticsItem(product)]);
    track("view_cart", { value: 0, items: [] });

    const layer = (window as DataLayerWindow).dataLayer ?? [];
    expect(layer.map((entry) => entry.event)).toEqual([
      "view_item_list",
      "view_item",
      "add_to_cart",
      "remove_from_cart",
      "view_cart",
      "begin_checkout",
      "view_cart",
    ]);
  });
});
