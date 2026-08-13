"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { toAnalyticsItem, trackBeginCheckout } from "@/lib/analytics";
import { cartSubtotal, resolveCartLines, useCart } from "@/lib/cart";
import { formatPrice, formatSize } from "@/lib/catalog";
import {
  type CheckoutForm,
  EMPTY_CHECKOUT_FORM,
  type FieldErrors,
  PAYMENT_LABEL,
  type PaymentMethod,
  validateCheckoutForm,
} from "@/lib/checkout/validate";

type Confirmation = {
  orderId: string;
  email: string;
  name: string;
  payment: PaymentMethod;
  total: number;
};

export function CheckoutView() {
  const { items, ready, clear } = useCart();
  const lines = useMemo(() => resolveCartLines(items), [items]);
  const subtotal = cartSubtotal(lines);
  const [form, setForm] = useState<CheckoutForm>(EMPTY_CHECKOUT_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ready || started.current || lines.length === 0 || confirmation) {
      return;
    }
    started.current = true;
    trackBeginCheckout(
      subtotal,
      lines.map((line) =>
        toAnalyticsItem(line.product, line.qty, line.variant.price),
      ),
    );
  }, [confirmation, lines, ready, subtotal]);

  function update<K extends keyof CheckoutForm>(
    key: K,
    value: CheckoutForm[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateCheckoutForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payment = form.payment as PaymentMethod;
    setConfirmation({
      orderId: `NORTE-${Date.now().toString(36).toUpperCase()}`,
      email: form.email.trim(),
      name: form.name.trim(),
      payment,
      total: subtotal,
    });
    clear();
  }

  if (confirmation) {
    return (
      <section className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
        <p className="text-secondary text-xs uppercase tracking-[0.16em]">
          Pedido confirmado
        </p>
        <h1 className="text-ink mt-2 text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
          Gracias, {confirmation.name}
        </h1>
        <p className="text-ink mt-4 max-w-xl text-sm leading-relaxed">
          Recibimos tu pedido{" "}
          <span className="font-semibold">{confirmation.orderId}</span>. Te
          escribimos a {confirmation.email} con el detalle. El pago es por{" "}
          {PAYMENT_LABEL[confirmation.payment].toLowerCase()}. El envío se
          coordina después de confirmar el pago.
        </p>
        <p className="text-ink mt-3 text-sm font-semibold">
          Total: {formatPrice(confirmation.total)}
        </p>
        <Link
          href="/productos"
          className="bg-brand mt-8 inline-flex h-12 items-center px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white"
        >
          Seguir comprando
        </Link>
      </section>
    );
  }

  if (ready && lines.length === 0) {
    return (
      <section className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
        <h1 className="text-ink text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
          Checkout
        </h1>
        <p className="text-ink mt-4 text-sm">
          No hay productos en el carrito para comprar.
        </p>
        <Link
          href="/productos"
          className="bg-brand mt-6 inline-flex h-12 items-center px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white"
        >
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
      <h1 className="text-ink text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
        Checkout
      </h1>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <form className="space-y-8" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend className="text-ink text-[13px] font-semibold uppercase tracking-[0.08em]">
              Datos de contacto
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                id="checkout-name"
                label="Nombre"
                autoComplete="given-name"
                value={form.name}
                error={errors.name}
                onChange={(value) => update("name", value)}
              />
              <Field
                id="checkout-last-name"
                label="Apellido"
                autoComplete="family-name"
                value={form.lastName}
                error={errors.lastName}
                onChange={(value) => update("lastName", value)}
              />
              <Field
                id="checkout-email"
                label="Email"
                type="email"
                autoComplete="email"
                value={form.email}
                error={errors.email}
                onChange={(value) => update("email", value)}
              />
              <Field
                id="checkout-phone"
                label="Teléfono"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                error={errors.phone}
                onChange={(value) => update("phone", value)}
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-ink text-[13px] font-semibold uppercase tracking-[0.08em]">
              Dirección de envío
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                id="checkout-address"
                label="Dirección"
                autoComplete="street-address"
                className="sm:col-span-2"
                value={form.address}
                error={errors.address}
                onChange={(value) => update("address", value)}
              />
              <Field
                id="checkout-postal"
                label="Código postal"
                autoComplete="postal-code"
                value={form.postalCode}
                error={errors.postalCode}
                onChange={(value) => update("postalCode", value)}
              />
            </div>
            <p className="text-secondary mt-2 text-[12px]">
              Método de envío a confirmar — te lo comunicamos por email.
            </p>
          </fieldset>

          <fieldset>
            <legend className="text-ink text-[13px] font-semibold uppercase tracking-[0.08em]">
              Medio de pago
            </legend>
            <div className="mt-4 flex flex-col gap-2">
              {(
                [
                  ["tarjeta", "Tarjeta de crédito/débito"],
                  ["mercadopago", "Mercado Pago"],
                  ["transferencia", "Transferencia bancaria"],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="border-surface-muted bg-surface-raised text-ink flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm font-semibold"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={form.payment === value}
                    onChange={() => update("payment", value)}
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.payment ? (
              <p className="text-warning mt-2 text-xs">{errors.payment}</p>
            ) : (
              <p className="text-secondary mt-2 text-xs">
                No pedimos número de tarjeta en este paso.
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            className="bg-brand h-12 w-full px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white sm:w-auto"
          >
            Confirmar pedido
          </button>
        </form>

        <aside className="bg-surface-tint p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink font-semibold">Total</span>
            <span className="text-ink text-[15px] font-semibold">
              {formatPrice(subtotal)}
            </span>
          </div>
          <ul className="divide-surface-muted mt-4 divide-y">
            {lines.map((line) => (
              <li
                key={line.variantId}
                className="flex justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="text-ink truncate font-semibold">
                    {line.product.name}
                  </p>
                  <p className="text-secondary mt-0.5 text-[12px]">
                    {line.variant.color.name} · {formatSize(line.variant.size)}{" "}
                    · {line.qty}
                  </p>
                </div>
                <p className="text-ink shrink-0 font-semibold">
                  {formatPrice(line.lineTotal)}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  className?: string;
}) {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="text-ink text-[13px] font-semibold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="border-surface-muted bg-surface-raised text-ink mt-1.5 h-11 w-full border px-3 text-sm"
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} className="text-warning mt-1.5 text-xs">
          {error}
        </p>
      ) : null}
    </div>
  );
}
