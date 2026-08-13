"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { trackAddToCart } from "@/lib/analytics";
import { useCart } from "@/lib/cart";
import type { Product, ProductSize } from "@/lib/catalog";
import {
  findVariant,
  formatPrice,
  formatSize,
  getMinPrice,
  getProductColors,
  getProductSizes,
} from "@/lib/catalog";

import { MinusIcon, PlusIcon, ReturnIcon, TruckIcon } from "../layout/icons";

type ProductPurchaseProps = {
  product: Product;
};

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const { add } = useCart();
  const colors = getProductColors(product);
  const sizes = getProductSizes(product);
  const [color, setColor] = useState<string | undefined>();
  const [size, setSize] = useState<ProductSize | undefined>(
    sizes.length === 1 ? sizes[0] : undefined,
  );
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const variant = useMemo(() => {
    if (!color || !size) {
      return undefined;
    }
    return findVariant(product, color, size);
  }, [color, product, size]);

  const price = variant?.price ?? getMinPrice(product);
  const installment = Math.round(price / 3);
  const maxQty = variant?.stock ?? 0;
  const selectedColor = colors.find((item) => item.slug === color);

  function sizeAvailable(candidate: ProductSize): boolean {
    return product.variants.some((item) => {
      if (item.size !== candidate) {
        return false;
      }
      if (color && item.color.slug !== color) {
        return false;
      }
      return item.stock > 0;
    });
  }

  function handleAdd() {
    setFeedback(null);

    if (!color || !size) {
      setError("Elegí una opción");
      return;
    }

    if (!variant || variant.stock <= 0) {
      setError("Sin stock para esa combinación");
      return;
    }

    const result = add({
      productId: product.id,
      variantId: variant.id,
      qty,
      maxQty: variant.stock,
    });

    if (!result.ok) {
      setError(
        result.reason === "max"
          ? "Llegaste al máximo disponible"
          : "No se pudo agregar",
      );
      return;
    }

    setError(null);
    setFeedback("Agregado al carrito");
    trackAddToCart(product, qty, variant.price);
  }

  const stockMessage = (() => {
    if (!color || !size) {
      return "Elegí color y talle para ver disponibilidad";
    }
    if (!variant || variant.stock <= 0) {
      return "Sin stock";
    }
    if (variant.stock <= 2) {
      return "Últimas unidades — envío 3 a 7 días";
    }
    return "En stock — envío 3 a 7 días";
  })();

  return (
    <div>
      <p className="text-secondary text-[11px] font-medium uppercase tracking-[0.08em]">
        {product.brand}
      </p>
      <h1 className="text-ink mt-1 text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
        {product.name}
      </h1>
      <p className="text-ink mt-4 text-[1.5rem] font-semibold">
        {formatPrice(price)}
      </p>
      <p className="text-secondary mt-1 text-[13px]">
        3 cuotas sin interés de {formatPrice(installment)}
      </p>

      <fieldset className="mt-8">
        <legend className="text-ink text-[14px] font-semibold">
          Color:{" "}
          <span className="font-normal">
            {selectedColor ? selectedColor.name : "elegí una opción"}
          </span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map((item) => {
            const selected = color === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                title={item.name}
                aria-pressed={selected}
                aria-label={item.name}
                className={
                  selected
                    ? "border-brand size-8 rounded-full border-2"
                    : "border-surface-muted size-8 rounded-full border-2"
                }
                style={{ backgroundColor: item.hex }}
                onClick={() => {
                  setColor(item.slug);
                  setError(null);
                  setFeedback(null);
                }}
              />
            );
          })}
        </div>
        {error && !color ? (
          <p className="text-warning mt-2 text-xs">Elegí una opción</p>
        ) : null}
      </fieldset>

      <fieldset className="mt-6">
        <legend className="w-full">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-ink text-[14px] font-semibold">
              Talle:{" "}
              <span className="font-normal">
                {size ? formatSize(size) : "elegí una opción"}
              </span>
            </span>
            <Link
              href="/guia-de-talles"
              className="text-brand text-[13px] font-semibold hover:underline"
            >
              Guía de talles
            </Link>
          </span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((item) => {
            const selected = size === item;
            const available = sizeAvailable(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                disabled={!available && Boolean(color)}
                className={
                  selected
                    ? "border-brand bg-brand text-surface-raised min-w-11 border px-3 py-2 text-xs font-semibold"
                    : "border-surface-muted bg-surface-raised text-ink hover:border-brand min-w-11 border px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                }
                onClick={() => {
                  setSize(item);
                  setQty(1);
                  setError(null);
                  setFeedback(null);
                }}
              >
                {formatSize(item)}
              </button>
            );
          })}
        </div>
        {error && !size ? (
          <p className="text-warning mt-2 text-xs">Elegí una opción</p>
        ) : null}
      </fieldset>

      <p
        className={
          variant && variant.stock > 0
            ? "text-brand mt-5 text-[13px] font-semibold"
            : "text-ink mt-5 text-[13px]"
        }
      >
        {stockMessage}
      </p>
      {error && color && size ? (
        <p className="text-warning mt-2 text-xs">{error}</p>
      ) : null}
      {feedback ? <p className="text-brand mt-2 text-xs">{feedback}</p> : null}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="border-surface-muted bg-surface-raised flex h-12 items-center border">
          <button
            type="button"
            className="text-ink flex size-12 items-center justify-center disabled:opacity-40"
            aria-label="Quitar uno"
            disabled={qty <= 1}
            onClick={() => setQty((current) => Math.max(1, current - 1))}
          >
            <MinusIcon className="size-4" />
          </button>
          <span
            className="min-w-8 text-center text-sm font-medium"
            aria-live="polite"
          >
            {qty}
          </span>
          <button
            type="button"
            className="text-ink flex size-12 items-center justify-center disabled:opacity-40"
            aria-label="Agregar uno"
            disabled={!variant || qty >= maxQty}
            onClick={() =>
              setQty((current) =>
                maxQty > 0 ? Math.min(maxQty, current + 1) : current,
              )
            }
          >
            <PlusIcon className="size-4" />
          </button>
        </div>
        <button
          type="button"
          className="bg-brand h-12 flex-1 px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white disabled:cursor-not-allowed disabled:opacity-50"
          disabled={variant !== undefined && variant.stock <= 0}
          onClick={handleAdd}
        >
          Agregar al carrito
        </button>
      </div>

      <ul className="text-ink mt-5 space-y-2 text-[13px]">
        <li className="flex items-start gap-2">
          <TruckIcon className="mt-0.5 size-4 shrink-0" />
          <span>Envío a todo el país. Recibilo en 3 a 7 días hábiles.</span>
        </li>
        <li className="flex items-start gap-2">
          <ReturnIcon className="mt-0.5 size-4 shrink-0" />
          <span>30 días para cambios y devoluciones sin costo.</span>
        </li>
      </ul>
    </div>
  );
}
