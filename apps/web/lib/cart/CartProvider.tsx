"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { addToCart, removeCartItem, setCartQty } from "./actions";
import { readCart, writeCart } from "./storage";
import type { AddToCartInput, AddToCartResult, CartItem } from "./types";

type CartContextValue = {
  items: CartItem[];
  count: number;
  ready: boolean;
  add: (input: AddToCartInput) => AddToCartResult;
  setQty: (variantId: string, qty: number, maxQty: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      writeCart(items);
    }
  }, [items, ready]);

  const add = useCallback((input: AddToCartInput): AddToCartResult => {
    let result: AddToCartResult = { ok: true };

    setItems((current) => {
      const next = addToCart(current, input);
      result = next.result;
      return next.items;
    });

    return result;
  }, []);

  const setQty = useCallback(
    (variantId: string, qty: number, maxQty: number) => {
      setItems((current) => setCartQty(current, variantId, qty, maxQty));
    },
    [],
  );

  const remove = useCallback((variantId: string) => {
    setItems((current) => removeCartItem(current, variantId));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const value = useMemo(
    () => ({ items, count, ready, add, setQty, remove, clear }),
    [items, count, ready, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
