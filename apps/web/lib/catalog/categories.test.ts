import { describe, expect, it } from "vitest";

import { CATEGORIES, getCategoryBySlug, isCategorySlug } from "./categories";

describe("categories", () => {
  it("exposes the four storefront categories", () => {
    expect(CATEGORIES.map((item) => item.slug)).toEqual([
      "remeras",
      "buzos",
      "pantalones",
      "accesorios",
    ]);
  });

  it("validates slugs", () => {
    expect(isCategorySlug("remeras")).toBe(true);
    expect(isCategorySlug("camperas")).toBe(false);
    expect(getCategoryBySlug("buzos")?.name).toBe("Buzos");
    expect(getCategoryBySlug("camperas")).toBeUndefined();
  });
});
