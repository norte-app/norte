"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";

import {
  toAnalyticsItem,
  trackRemoveFromCart,
  trackViewCart,
} from "@/lib/analytics";
import {
  type CartLine,
  cartSubtotal,
  resolveCartLines,
  useCart,
} from "@/lib/cart";
import { formatPrice, formatSize } from "@/lib/catalog";

import { MinusIcon, PlusIcon } from "../layout/icons";
import { MediaPlaceholder } from "../ui/MediaPlaceholder";

export function CartView() {
  const { items, ready, setQty, remove } = useCart();
  const lines = useMemo(() => resolveCartLines(items), [items]);
  const subtotal = cartSubtotal(lines);
  const viewed = useRef(false);

  useEffect(() => {
    if (!ready || viewed.current) {
      return;
    }
    viewed.current = true;
    trackViewCart(
      subtotal,
      lines.map((line) =>
        toAnalyticsItem(line.product, line.qty, line.variant.price),
      ),
    );
  }, [lines, ready, subtotal]);

  const empty = lines.length === 0;

  return (
    <section className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
      <h1 className="text-ink text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
        Carrito
      </h1>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          {!ready ? (
            <p className="text-secondary py-10 text-sm">Cargando carrito…</p>
          ) : empty ? (
            <div className="border-surface-muted bg-surface-raised border px-4 py-10">
              <p className="text-ink text-sm">Tu carrito está vacío.</p>
              <Link
                href="/productos"
                className="bg-brand mt-5 inline-flex px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Ver productos
              </Link>
            </div>
          ) : (
            <ul className="divide-surface-muted border-surface-muted divide-y border-y">
              {lines.map((line) => (
                <CartLineRow
                  key={line.variantId}
                  line={line}
                  onQty={(qty) =>
                    setQty(line.variantId, qty, line.variant.stock)
                  }
                  onRemove={() => {
                    trackRemoveFromCart(line.product, line.qty);
                    remove(line.variantId);
                  }}
                />
              ))}
            </ul>
          )}
        </div>

        <aside className="bg-surface-tint p-5">
          <div className="flex items-center justify-between text-sm">
            <p className="text-ink font-semibold">Subtotal</p>
            <p className="text-ink text-[15px] font-semibold">
              {formatPrice(subtotal)}
            </p>
          </div>
          <p className="text-secondary mt-2 text-[12px]">
            Envío a calcular en el checkout.
          </p>

          {empty ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="bg-brand mt-6 h-12 w-full text-xs font-semibold uppercase tracking-[0.16em] text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Finalizar compra
            </button>
          ) : (
            <Link
              href="/checkout"
              className="bg-brand mt-6 flex h-12 w-full items-center justify-center text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              Finalizar compra
            </Link>
          )}
        </aside>
      </div>
    </section>
  );
}

function CartLineRow({
  line,
  onQty,
  onRemove,
}: {
  line: CartLine;
  onQty: (qty: number) => void;
  onRemove: () => void;
}) {
  const atMax = line.qty >= line.variant.stock;

  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center">
      <MediaPlaceholder className="aspect-[3/4] w-full" />
      <div className="min-w-0">
        <Link
          href={`/productos/${line.product.slug}`}
          className="text-ink hover:text-brand mt-0.5 block truncate text-[14px] font-semibold"
        >
          {line.product.name}
        </Link>
        <p className="text-secondary mt-1 text-[13px]">
          <span className="text-ink font-semibold">Color:</span>{" "}
          {line.variant.color.name} ·{" "}
          <span className="text-ink font-semibold">Talle:</span>{" "}
          {formatSize(line.variant.size)}
        </p>
        <p className="text-ink mt-2 text-[14px] font-semibold sm:hidden">
          {formatPrice(line.lineTotal)}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="border-surface-muted bg-surface-raised flex h-10 items-center border">
            <button
              type="button"
              className="text-ink flex size-10 items-center justify-center disabled:opacity-40"
              aria-label="Quitar uno"
              onClick={() => {
                if (line.qty <= 1) {
                  onRemove();
                  return;
                }
                onQty(line.qty - 1);
              }}
            >
              <MinusIcon className="size-4" />
            </button>
            <span
              className="min-w-8 text-center text-sm font-medium"
              aria-live="polite"
            >
              {line.qty}
            </span>
            <button
              type="button"
              className="text-ink flex size-10 items-center justify-center disabled:opacity-40"
              aria-label="Agregar uno"
              disabled={atMax}
              onClick={() => onQty(line.qty + 1)}
            >
              <PlusIcon className="size-4" />
            </button>
          </div>
          <button
            type="button"
            className="text-secondary hover:text-brand text-xs font-semibold uppercase tracking-[0.08em]"
            onClick={onRemove}
          >
            Quitar
          </button>
        </div>
      </div>
      <p className="text-ink hidden text-[14px] font-semibold sm:block">
        {formatPrice(line.lineTotal)}
      </p>
    </li>
  );
}
