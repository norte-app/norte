import { describe, expect, it } from "vitest";
import {
  featured,
  filter,
  findVariant,
  formatPrice,
  formatSize,
  getBySlug,
  getMinPrice,
  getProductById,
  getProductColors,
  getProductSizes,
  getTotalStock,
  getVariantById,
  isLowStock,
  isOutOfStock,
  newest,
  productHref,
  related,
  search,
  sort,
  uniqueColors,
  uniqueSizes,
} from "./helpers";
import { PRODUCTS } from "./products";
import type { Product } from "./types";

function product(
  overrides: Partial<Product> & Pick<Product, "variants">,
): Product {
  return {
    id: "prod_test",
    slug: "test",
    name: "Test",
    description: "Desc",
    materials: "Algodón",
    category: "remeras",
    brand: "NORTE",
    images: [],
    featured: false,
    createdAt: "2026-01-01",
    ...overrides,
  };
}

const variant = {
  id: "v1",
  sku: "SKU-1",
  color: { slug: "negro", name: "Negro", hex: "#171717" },
  size: "M" as const,
  stock: 4,
  price: 2000,
};

describe("formatPrice", () => {
  it("formats ARS without cents", () => {
    expect(formatPrice(1290)).toMatch(/1.?290/);
    expect(formatPrice(1290)).toMatch(/\$|ARS/);
  });
});

describe("formatSize", () => {
  it("translates unique size", () => {
    expect(formatSize("UNICO")).toBe("Único");
    expect(formatSize("M")).toBe("M");
  });
});

describe("getMinPrice", () => {
  it("returns the cheapest variant", () => {
    const item = product({
      variants: [
        { ...variant, price: 3000 },
        { ...variant, id: "v2", price: 1500 },
      ],
    });
    expect(getMinPrice(item)).toBe(1500);
  });

  it("returns 0 when there are no variants", () => {
    expect(getMinPrice(product({ variants: [] }))).toBe(0);
  });
});

describe("lookups", () => {
  it("finds products by slug and id", () => {
    const first = PRODUCTS[0];
    expect(getBySlug(first.slug)?.id).toBe(first.id);
    expect(getProductById(first.id)?.slug).toBe(first.slug);
    expect(getBySlug("no-existe")).toBeUndefined();
    expect(getProductById("no-existe")).toBeUndefined();
  });

  it("finds a variant across the catalog", () => {
    const first = PRODUCTS[0].variants[0];
    const found = getVariantById(first.id);
    expect(found?.variant.id).toBe(first.id);
    expect(found?.product.id).toBe(PRODUCTS[0].id);
    expect(getVariantById("missing")).toBeUndefined();
  });

  it("builds the product href", () => {
    expect(productHref(PRODUCTS[0])).toBe(`/productos/${PRODUCTS[0].slug}`);
  });
});

describe("stock", () => {
  it("sums variant stock", () => {
    const item = product({
      variants: [
        { ...variant, stock: 2 },
        { ...variant, id: "v2", stock: 3 },
      ],
    });
    expect(getTotalStock(item)).toBe(5);
    expect(isOutOfStock(item)).toBe(false);
  });

  it("detects out of stock and ignores low-stock when empty", () => {
    const empty = product({
      variants: [{ ...variant, stock: 0 }],
    });
    expect(isOutOfStock(empty)).toBe(true);
    expect(isLowStock(empty)).toBe(false);
  });

  it("detects low stock on any available variant", () => {
    const item = product({
      variants: [
        { ...variant, stock: 8 },
        { ...variant, id: "v2", stock: 2 },
      ],
    });
    expect(isLowStock(item)).toBe(true);
  });
});

describe("filter", () => {
  it("filters by category, color, size and stock", () => {
    const remeras = filter(PRODUCTS, { category: "remeras" });
    expect(remeras.every((item) => item.category === "remeras")).toBe(true);

    const many = filter(PRODUCTS, { category: ["remeras", "buzos"] });
    expect(
      many.every(
        (item) => item.category === "remeras" || item.category === "buzos",
      ),
    ).toBe(true);

    const negroM = filter(PRODUCTS, { color: "negro", size: "M" });
    expect(negroM.length).toBeGreaterThan(0);
    expect(
      negroM.every((item) =>
        item.variants.some(
          (entry) => entry.color.slug === "negro" && entry.size === "M",
        ),
      ),
    ).toBe(true);

    const inStock = filter(PRODUCTS, { inStock: true, color: "oxido" });
    expect(
      inStock.every((item) =>
        item.variants.some(
          (entry) => entry.color.slug === "oxido" && entry.stock > 0,
        ),
      ),
    ).toBe(true);
  });

  it("filters by price band", () => {
    const cheap = filter(PRODUCTS, { maxPrice: 1500 });
    expect(cheap.every((item) => getMinPrice(item) <= 1500)).toBe(true);

    const mid = filter(PRODUCTS, { minPrice: 1500, maxPrice: 2500 });
    expect(
      mid.every((item) => {
        const price = getMinPrice(item);
        return price >= 1500 && price <= 2500;
      }),
    ).toBe(true);
  });

  it("returns everything when filters are empty", () => {
    expect(filter(PRODUCTS).map((item) => item.id)).toEqual(
      PRODUCTS.map((item) => item.id),
    );
  });
});

describe("sort", () => {
  it("sorts by price, name, newest and featured", () => {
    const asc = sort(PRODUCTS, "price-asc");
    expect(getMinPrice(asc[0])).toBeLessThanOrEqual(getMinPrice(asc[1]));

    const desc = sort(PRODUCTS, "price-desc");
    expect(getMinPrice(desc[0])).toBeGreaterThanOrEqual(getMinPrice(desc[1]));

    const names = sort(PRODUCTS, "name-asc").map((item) => item.name);
    const expected = [...names].sort((a, b) => a.localeCompare(b, "es-AR"));
    expect(names).toEqual(expected);

    const newestFirst = sort(PRODUCTS, "newest");
    expect(
      newestFirst[0].createdAt >= newestFirst[newestFirst.length - 1].createdAt,
    ).toBe(true);

    const featuredFirst = sort(PRODUCTS, "featured");
    const firstUnfeatured = featuredFirst.findIndex((item) => !item.featured);
    expect(
      featuredFirst.slice(0, firstUnfeatured).every((item) => item.featured),
    ).toBe(true);
  });
});

describe("search", () => {
  it("matches name, brand and accent-insensitive text", () => {
    const byName = search(PRODUCTS, "cardal");
    expect(byName.some((item) => item.slug === "remera-oversize-cardal")).toBe(
      true,
    );

    const accent = search(PRODUCTS, "pantalon");
    expect(accent.some((item) => item.category === "pantalones")).toBe(true);

    expect(search(PRODUCTS, "   ").length).toBe(PRODUCTS.length);
    expect(search(PRODUCTS, "zzzz-no-match")).toEqual([]);
  });
});

describe("colors, sizes and rails", () => {
  it("deduplicates colors and keeps size order", () => {
    const item = PRODUCTS[0];
    const colors = getProductColors(item);
    expect(new Set(colors.map((color) => color.slug)).size).toBe(colors.length);

    const sizes = getProductSizes(item);
    expect(sizes).toEqual(["S", "M", "L", "XL"]);

    expect(uniqueSizes(PRODUCTS)).toContain("UNICO");
    expect(uniqueColors(PRODUCTS).length).toBeGreaterThan(1);
  });

  it("returns newest and featured slices", () => {
    expect(newest(PRODUCTS, 2)).toHaveLength(2);
    expect(featured(PRODUCTS, 3).every((item) => item.featured)).toBe(true);
  });

  it("prefers same-category related products", () => {
    const remera = getBySlug("remera-oversize-cardal");
    expect(remera).toBeDefined();
    if (!remera) {
      return;
    }
    const relatedItems = related(remera, 4);
    expect(relatedItems).toHaveLength(4);
    expect(relatedItems.some((item) => item.id === remera.id)).toBe(false);
    expect(relatedItems[0].category).toBe("remeras");
  });

  it("finds a variant by color and size", () => {
    const item = PRODUCTS[0];
    const match = findVariant(item, "negro", "M");
    expect(match?.color.slug).toBe("negro");
    expect(match?.size).toBe("M");
    expect(findVariant(item, "nope", "M")).toBeUndefined();
  });
});
