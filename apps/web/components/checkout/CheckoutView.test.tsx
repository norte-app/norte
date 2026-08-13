import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CART_STORAGE_KEY } from "@/lib/cart";
import { PRODUCTS } from "@/lib/catalog";
import { renderWithCart } from "@/test/render";

import { CheckoutView } from "./CheckoutView";

vi.mock("next/link", () => ({
  default({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },
}));

const product = PRODUCTS[0];
const variant = product.variants.find((item) => item.stock > 0);

afterEach(() => {
  window.localStorage.clear();
});

describe("CheckoutView", () => {
  it("blocks checkout when the cart is empty", async () => {
    renderWithCart(<CheckoutView />);
    expect(
      await screen.findByText("No hay productos en el carrito para comprar."),
    ).toBeInTheDocument();
  });

  it("shows field errors and then confirms a valid order", async () => {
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

    const user = userEvent.setup();
    renderWithCart(<CheckoutView />);

    expect(await screen.findByText(product.name)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /confirmar pedido/i }));
    expect(await screen.findByText("Ingresá tu nombre")).toBeInTheDocument();
    expect(screen.getByText("Ingresá un email válido")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Nombre"), "Ana");
    await user.type(screen.getByLabelText("Apellido"), "Pérez");
    await user.type(screen.getByLabelText("Email"), "ana@norte.test");
    await user.type(screen.getByLabelText("Teléfono"), "1155551234");
    await user.type(screen.getByLabelText("Dirección"), "Defensa 123");
    await user.type(screen.getByLabelText("Código postal"), "1065");
    await user.click(screen.getByLabelText(/tarjeta de crédito/i));
    await user.click(screen.getByRole("button", { name: /confirmar pedido/i }));

    expect(await screen.findByText(/gracias, ana/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(window.localStorage.getItem(CART_STORAGE_KEY)).toBe("[]");
    });
  });
});
