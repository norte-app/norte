import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CART_STORAGE_KEY, readCart } from "@/lib/cart";
import { PRODUCTS } from "@/lib/catalog";
import { renderWithCart } from "@/test/render";

import { CartView } from "./CartView";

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
const variant = product.variants.find((item) => item.stock > 2);

afterEach(() => {
  window.localStorage.clear();
});

describe("CartView", () => {
  it("shows the empty state", async () => {
    renderWithCart(<CartView />);
    expect(
      await screen.findByText("Tu carrito está vacío."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /ver productos/i }),
    ).toHaveAttribute("href", "/productos");
  });

  it("lists a stored line and can remove it", async () => {
    expect(variant).toBeDefined();
    if (!variant) {
      return;
    }

    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        { productId: product.id, variantId: variant.id, qty: 2 },
      ]),
    );

    const user = userEvent.setup();
    renderWithCart(<CartView />);

    expect(await screen.findByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(/color:/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /quitar$/i }));
    await waitFor(() => {
      expect(readCart()).toEqual([]);
    });
  });
});
