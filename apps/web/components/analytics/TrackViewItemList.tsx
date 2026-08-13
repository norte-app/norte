"use client";

import { useEffect } from "react";

import { trackViewItemList } from "@/lib/analytics";
import type { Product } from "@/lib/catalog";

export function TrackViewItemList({
  name,
  products,
}: {
  name: string;
  products: readonly Product[];
}) {
  useEffect(() => {
    trackViewItemList(name, products);
  }, [name, products]);

  return null;
}
