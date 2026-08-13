"use client";

import { useEffect } from "react";

import { trackViewItem } from "@/lib/analytics";
import type { Product } from "@/lib/catalog";

export function TrackViewItem({ product }: { product: Product }) {
  useEffect(() => {
    trackViewItem(product);
  }, [product]);

  return null;
}
