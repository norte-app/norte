import type { Product } from "@/lib/catalog";
import { getCategoryBySlug, getMinPrice } from "@/lib/catalog";

export type AnalyticsItem = {
  item_id: string;
  item_name: string;
  price?: number;
  quantity?: number;
  item_category?: string;
};

type AnalyticsPayloads = {
  view_item_list: {
    item_list_name: string;
    items: AnalyticsItem[];
  };
  view_item: {
    item_id: string;
    item_name: string;
    price: number;
    item_category: string;
  };
  add_to_cart: {
    item_id: string;
    item_name: string;
    price: number;
    quantity: number;
  };
  remove_from_cart: {
    item_id: string;
    item_name: string;
    quantity: number;
  };
  view_cart: {
    value: number;
    items: AnalyticsItem[];
  };
  begin_checkout: {
    value: number;
    items: AnalyticsItem[];
  };
};

export type AnalyticsEvent = keyof AnalyticsPayloads;

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

function dataLayer(): Record<string, unknown>[] {
  if (typeof window === "undefined") {
    return [];
  }

  const target = window as DataLayerWindow;
  if (!target.dataLayer) {
    target.dataLayer = [];
  }
  return target.dataLayer;
}

export function track<E extends AnalyticsEvent>(
  event: E,
  payload: AnalyticsPayloads[E],
): void {
  if (typeof window === "undefined") {
    return;
  }

  dataLayer().push({ event, ...payload });
}

export function toAnalyticsItem(
  product: Product,
  quantity = 1,
  price = getMinPrice(product),
): AnalyticsItem {
  return {
    item_id: product.id,
    item_name: product.name,
    price,
    quantity,
    item_category:
      getCategoryBySlug(product.category)?.name ?? product.category,
  };
}

export function trackViewItemList(
  itemListName: string,
  products: readonly Product[],
): void {
  track("view_item_list", {
    item_list_name: itemListName,
    items: products.map((product) => toAnalyticsItem(product)),
  });
}

export function trackViewItem(product: Product): void {
  track("view_item", {
    item_id: product.id,
    item_name: product.name,
    price: getMinPrice(product),
    item_category:
      getCategoryBySlug(product.category)?.name ?? product.category,
  });
}

export function trackAddToCart(
  product: Product,
  quantity: number,
  price: number,
): void {
  track("add_to_cart", {
    item_id: product.id,
    item_name: product.name,
    price,
    quantity,
  });
}

export function trackRemoveFromCart(product: Product, quantity: number): void {
  track("remove_from_cart", {
    item_id: product.id,
    item_name: product.name,
    quantity,
  });
}

export function trackViewCart(value: number, items: AnalyticsItem[]): void {
  track("view_cart", { value, items });
}

export function trackBeginCheckout(
  value: number,
  items: AnalyticsItem[],
): void {
  track("begin_checkout", { value, items });
}
