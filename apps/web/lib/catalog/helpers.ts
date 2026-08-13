import { PRODUCTS } from "./products";
import type {
  CatalogFilters,
  CatalogSort,
  Product,
  ProductColor,
  ProductSize,
  ProductVariant,
} from "./types";

const SIZE_ORDER: readonly ProductSize[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "UNICO",
];

const LOW_STOCK_THRESHOLD = 2;

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function categoriesOf(
  category: CatalogFilters["category"],
): readonly string[] | null {
  if (!category) {
    return null;
  }
  return typeof category === "string" ? [category] : category;
}

function matchingVariants(
  product: Product,
  filters: CatalogFilters,
): ProductVariant[] {
  return product.variants.filter((variant) => {
    if (filters.color && variant.color.slug !== filters.color) {
      return false;
    }
    if (filters.size && variant.size !== filters.size) {
      return false;
    }
    if (filters.inStock && variant.stock <= 0) {
      return false;
    }
    return true;
  });
}

export function getMinPrice(product: Product): number {
  if (product.variants.length === 0) {
    return 0;
  }
  return Math.min(...product.variants.map((variant) => variant.price));
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getVariantById(
  variantId: string,
): { product: Product; variant: ProductVariant } | undefined {
  for (const product of PRODUCTS) {
    const variant = product.variants.find((item) => item.id === variantId);
    if (variant) {
      return { product, variant };
    }
  }

  return undefined;
}

export function filter(
  products: readonly Product[],
  filters: CatalogFilters = {},
): Product[] {
  const categories = categoriesOf(filters.category);

  return products.filter((product) => {
    if (categories && !categories.includes(product.category)) {
      return false;
    }

    const variants = matchingVariants(product, filters);
    if (variants.length === 0) {
      return false;
    }

    const price = Math.min(...variants.map((variant) => variant.price));
    if (filters.minPrice !== undefined && price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && price > filters.maxPrice) {
      return false;
    }

    return true;
  });
}

export function sort(
  products: readonly Product[],
  sortBy: CatalogSort = "featured",
): Product[] {
  const next = [...products];

  next.sort((left, right) => {
    switch (sortBy) {
      case "price-asc":
        return getMinPrice(left) - getMinPrice(right);
      case "price-desc":
        return getMinPrice(right) - getMinPrice(left);
      case "name-asc":
        return left.name.localeCompare(right.name, "es-AR");
      case "name-desc":
        return right.name.localeCompare(left.name, "es-AR");
      case "newest":
        return right.createdAt.localeCompare(left.createdAt);
      case "featured":
        if (left.featured !== right.featured) {
          return left.featured ? -1 : 1;
        }
        return left.name.localeCompare(right.name, "es-AR");
      default: {
        const _exhaustive: never = sortBy;
        return _exhaustive;
      }
    }
  });

  return next;
}

export function search(products: readonly Product[], query: string): Product[] {
  const needle = normalize(query);
  if (!needle) {
    return [...products];
  }

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.description,
      product.slug,
      product.category,
      product.brand,
      ...product.variants.map((variant) => variant.color.name),
    ]
      .map(normalize)
      .join(" ");

    return haystack.includes(needle);
  });
}

export function formatSize(size: ProductSize): string {
  return size === "UNICO" ? "Único" : size;
}

export function productHref(product: Product): string {
  return `/productos/${product.slug}`;
}

export function getTotalStock(product: Product): number {
  return product.variants.reduce((sum, variant) => sum + variant.stock, 0);
}

export function isOutOfStock(product: Product): boolean {
  return getTotalStock(product) <= 0;
}

export function isLowStock(product: Product): boolean {
  if (isOutOfStock(product)) {
    return false;
  }

  return product.variants.some(
    (variant) => variant.stock > 0 && variant.stock <= LOW_STOCK_THRESHOLD,
  );
}

export function getProductColors(product: Product): ProductColor[] {
  const colors = new Map<string, ProductColor>();
  for (const variant of product.variants) {
    colors.set(variant.color.slug, variant.color);
  }
  return [...colors.values()];
}

export function getProductSizes(product: Product): ProductSize[] {
  const sizes = new Set<ProductSize>();
  for (const variant of product.variants) {
    sizes.add(variant.size);
  }
  return SIZE_ORDER.filter((size) => sizes.has(size));
}

export function uniqueColors(products: readonly Product[]): ProductColor[] {
  const colors = new Map<string, ProductColor>();
  for (const product of products) {
    for (const variant of product.variants) {
      colors.set(variant.color.slug, variant.color);
    }
  }
  return [...colors.values()];
}

export function uniqueSizes(products: readonly Product[]): ProductSize[] {
  const sizes = new Set<ProductSize>();
  for (const product of products) {
    for (const variant of product.variants) {
      sizes.add(variant.size);
    }
  }
  return SIZE_ORDER.filter((size) => sizes.has(size));
}

export function newest(products: readonly Product[], limit = 4): Product[] {
  return sort(products, "newest").slice(0, limit);
}

export function featured(products: readonly Product[], limit = 4): Product[] {
  return sort(
    products.filter((product) => product.featured),
    "featured",
  ).slice(0, limit);
}

export function related(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const extras = PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      !sameCategory.some((candidate) => candidate.id === item.id),
  );

  return [...sameCategory, ...extras].slice(0, limit);
}

export function findVariant(
  product: Product,
  colorSlug: string,
  size: ProductSize,
): ProductVariant | undefined {
  return product.variants.find(
    (variant) => variant.color.slug === colorSlug && variant.size === size,
  );
}
