import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readCart } from "@/lib/cart";
import { PRODUCTS } from "@/lib/catalog";
import { renderWithCart } from "@/test/render";

import { ProductPurchase } from "./ProductPurchase";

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

afterEach(() => {
  window.localStorage.clear();
});

const product = PRODUCTS[0];
const inStock = product.variants.find((item) => item.stock > 1);

describe("ProductPurchase", () => {
  it("asks for color and size before adding", async () => {
    const user = userEvent.setup();
    renderWithCart(<ProductPurchase product={product} />);

    await user.click(
      screen.getByRole("button", { name: /agregar al carrito/i }),
    );
    expect(screen.getAllByText("Elegí una opción").length).toBeGreaterThan(0);
    expect(readCart()).toEqual([]);
  });

  it("adds the selected variant to the cart", async () => {
    expect(inStock).toBeDefined();
    if (!inStock) {
      return;
    }

    const user = userEvent.setup();
    renderWithCart(<ProductPurchase product={product} />);

    await user.click(
      screen.getAllByRole("button", { name: inStock.color.name })[0],
    );
    await user.click(screen.getByRole("button", { name: inStock.size }));
    await user.click(
      screen.getByRole("button", { name: /agregar al carrito/i }),
    );

    expect(await screen.findByText("Agregado al carrito")).toBeInTheDocument();
    expect(readCart()).toEqual([
      { productId: product.id, variantId: inStock.id, qty: 1 },
    ]);
  });
});
