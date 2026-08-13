import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { formatPrice, getMinPrice, PRODUCTS } from "@/lib/catalog";

import { ProductCard } from "./ProductCard";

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

describe("ProductCard", () => {
  it("renders name, price and link", () => {
    const product = PRODUCTS[0];
    render(<ProductCard product={product} />);

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(/1\.290/)).toBeInTheDocument();
    expect(formatPrice(getMinPrice(product))).toMatch(/1.?290/);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      `/productos/${product.slug}`,
    );
  });

  it("shows low-stock badge when a variant is almost gone", () => {
    const product = PRODUCTS.find((item) =>
      item.variants.some((variant) => variant.stock > 0 && variant.stock <= 2),
    );
    expect(product).toBeDefined();
    if (!product) {
      return;
    }

    render(<ProductCard product={product} />);
    expect(screen.getAllByText(/últimas unidades/i).length).toBeGreaterThan(0);
  });
});
