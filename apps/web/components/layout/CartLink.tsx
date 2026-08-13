"use client";

import Link from "next/link";

import { useCart } from "@/lib/cart";

import { CartIcon } from "./icons";

export function CartLink() {
  const { count } = useCart();
  const label = count > 0 ? `Carrito, ${count} productos` : "Carrito";

  return (
    <Link
      href="/carrito"
      className="text-ink relative flex size-10 items-center justify-center md:size-11"
      aria-label={label}
    >
      <CartIcon className="size-[22px]" />
      {count > 0 ? (
        <span className="bg-brand font-display text-surface-raised absolute right-1.5 top-1.5 flex min-w-4 items-center justify-center px-1 text-[0.65rem] leading-4">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
