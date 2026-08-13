import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { emptyCatalogQuery } from "@/lib/catalog";

import { CatalogFilters } from "./CatalogFilters";

const colors = [
  { slug: "negro", name: "Negro", hex: "#171717" },
  { slug: "petrol", name: "Petrol", hex: "#1E4E5F" },
];

describe("CatalogFilters", () => {
  it("toggles category, size and stock", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onClear = vi.fn();

    render(
      <CatalogFilters
        query={emptyCatalogQuery()}
        colors={colors}
        sizes={["S", "M", "UNICO"]}
        showCategory
        onChange={onChange}
        onClear={onClear}
      />,
    );

    await user.click(screen.getByLabelText("Remeras"));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ category: ["remeras"] }),
    );

    await user.click(screen.getByRole("button", { name: "M" }));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ size: "M" }),
    );

    await user.click(screen.getByRole("button", { name: "Negro" }));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ color: "negro" }),
    );

    await user.click(screen.getByLabelText("Solo con stock"));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ inStock: true }),
    );

    await user.click(screen.getByRole("button", { name: /limpiar filtros/i }));
    expect(onClear).toHaveBeenCalled();
  });
});
