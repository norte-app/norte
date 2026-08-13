import { describe, expect, it } from "vitest";

import {
  type CatalogQuery,
  catalogQueryToSearchParams,
  countActiveFilters,
  emptyCatalogQuery,
  fromUrlSearchParams,
  PAGE_SIZE,
  parseCatalogSearchParams,
  queryToFilters,
} from "./query";

describe("parseCatalogSearchParams", () => {
  it("reads comma lists, repeated keys and defaults", () => {
    const parsed = parseCatalogSearchParams({
      category: "remeras,buzos",
      size: "M",
      color: "negro",
      price: "1500-2500",
      inStock: "1",
      sort: "newest",
    });

    expect(parsed).toEqual({
      category: ["remeras", "buzos"],
      size: "M",
      color: "negro",
      price: "1500-2500",
      inStock: true,
      sort: "newest",
    });
  });

  it("ignores invalid category, size and sort", () => {
    const parsed = parseCatalogSearchParams({
      category: "camperas",
      size: "GIGANTE",
      sort: "random",
      inStock: "false",
    });

    expect(parsed.category).toEqual([]);
    expect(parsed.size).toBeUndefined();
    expect(parsed.sort).toBe("price-asc");
    expect(parsed.inStock).toBe(false);
  });

  it("accepts inStock=true and array values", () => {
    const parsed = parseCatalogSearchParams({
      category: ["remeras", "accesorios"],
      inStock: ["true"],
      size: ["UNICO"],
    });
    expect(parsed.category).toEqual(["remeras", "accesorios"]);
    expect(parsed.inStock).toBe(true);
    expect(parsed.size).toBe("UNICO");
  });
});

describe("catalogQueryToSearchParams", () => {
  it("omits default sort and empty filters", () => {
    const params = catalogQueryToSearchParams({
      category: [],
      inStock: false,
      sort: "price-asc",
    });
    expect(params.toString()).toBe("");
  });

  it("serializes active filters and skips default sort", () => {
    const params = catalogQueryToSearchParams({
      category: ["remeras", "buzos"],
      color: "petrol",
      size: "L",
      price: "mas-3500",
      inStock: true,
      sort: "featured",
    });

    expect(params.getAll("category")).toEqual(["remeras", "buzos"]);
    expect(params.get("color")).toBe("petrol");
    expect(params.get("size")).toBe("L");
    expect(params.get("price")).toBe("mas-3500");
    expect(params.get("inStock")).toBe("1");
    expect(params.get("sort")).toBe("featured");
  });
});

describe("fromUrlSearchParams", () => {
  it("keeps single values as strings and repeats as arrays", () => {
    const params = new URLSearchParams();
    params.append("category", "remeras");
    params.append("category", "buzos");
    params.set("color", "negro");

    expect(fromUrlSearchParams(params)).toEqual({
      category: ["remeras", "buzos"],
      color: "negro",
    });
  });
});

describe("queryToFilters and counts", () => {
  it("maps a price band and a locked category", () => {
    const filters = queryToFilters(
      {
        category: ["remeras"],
        price: "1500-2500",
        inStock: true,
        sort: "price-asc",
      },
      "pantalones",
    );

    expect(filters.category).toBe("pantalones");
    expect(filters.minPrice).toBe(1500);
    expect(filters.maxPrice).toBe(2500);
    expect(filters.inStock).toBe(true);
  });

  it("counts only the filters that apply to the page", () => {
    const query: CatalogQuery = {
      category: ["remeras", "buzos"],
      color: "negro",
      size: "M",
      price: "hasta-1500",
      inStock: true,
      sort: "price-asc",
    };

    expect(countActiveFilters(query, { includeCategory: true })).toBe(6);
    expect(countActiveFilters(query, { includeCategory: false })).toBe(4);
    expect(
      countActiveFilters(emptyCatalogQuery(), { includeCategory: true }),
    ).toBe(0);
  });

  it("keeps PAGE_SIZE at 6", () => {
    expect(PAGE_SIZE).toBe(6);
  });
});
