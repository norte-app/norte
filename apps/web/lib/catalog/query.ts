import { isCategorySlug } from "./categories";
import type {
  CatalogFilters,
  CatalogSort,
  CategorySlug,
  PriceBand,
  ProductSize,
} from "./types";

export const PAGE_SIZE = 6;

export const PRICE_BANDS: readonly PriceBand[] = [
  { slug: "hasta-1500", label: "Hasta $1.500", maxPrice: 1500 },
  {
    slug: "1500-2500",
    label: "$1.500 – $2.500",
    minPrice: 1500,
    maxPrice: 2500,
  },
  {
    slug: "2500-3500",
    label: "$2.500 – $3.500",
    minPrice: 2500,
    maxPrice: 3500,
  },
  { slug: "mas-3500", label: "Más de $3.500", minPrice: 3500 },
];

export const SORT_OPTIONS: readonly {
  value: CatalogSort;
  label: string;
}[] = [
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
  { value: "newest", label: "Más nuevos" },
  { value: "featured", label: "Destacados" },
];

const SORT_VALUES = new Set<string>(SORT_OPTIONS.map((item) => item.value));
const SIZE_VALUES = new Set<string>([
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "UNICO",
]);

export type CatalogQuery = {
  category: CategorySlug[];
  color?: string;
  size?: ProductSize;
  price?: string;
  inStock: boolean;
  sort: CatalogSort;
};

export type CatalogSearchParams = {
  [key: string]: string | string[] | undefined;
};

function asList(value: string | string[] | undefined): string[] {
  if (!value) {
    return [];
  }
  const parts = Array.isArray(value) ? value : [value];
  return parts.flatMap((part) => part.split(",")).filter(Boolean);
}

function asOne(value: string | string[] | undefined): string | undefined {
  return asList(value)[0];
}

function isSort(value: string): value is CatalogSort {
  return SORT_VALUES.has(value);
}

function isSize(value: string): value is ProductSize {
  return SIZE_VALUES.has(value);
}

export function fromUrlSearchParams(
  searchParams: URLSearchParams,
): CatalogSearchParams {
  const record: CatalogSearchParams = {};
  for (const key of new Set(searchParams.keys())) {
    const all = searchParams.getAll(key);
    record[key] = all.length > 1 ? all : all[0];
  }
  return record;
}

export function parseCatalogSearchParams(
  searchParams: CatalogSearchParams,
): CatalogQuery {
  const sortValue = asOne(searchParams.sort);
  const sizeValue = asOne(searchParams.size);
  const priceValue = asOne(searchParams.price);
  const colorValue = asOne(searchParams.color);
  const inStockValue = asOne(searchParams.inStock);
  const categoryValues = asList(searchParams.category).filter(isCategorySlug);

  return {
    category: categoryValues,
    color: colorValue,
    size: sizeValue && isSize(sizeValue) ? sizeValue : undefined,
    price: priceValue,
    inStock: inStockValue === "1" || inStockValue === "true",
    sort: sortValue && isSort(sortValue) ? sortValue : "price-asc",
  };
}

export function catalogQueryToSearchParams(
  query: CatalogQuery,
): URLSearchParams {
  const params = new URLSearchParams();

  for (const slug of query.category) {
    params.append("category", slug);
  }
  if (query.color) {
    params.set("color", query.color);
  }
  if (query.size) {
    params.set("size", query.size);
  }
  if (query.price) {
    params.set("price", query.price);
  }
  if (query.inStock) {
    params.set("inStock", "1");
  }
  if (query.sort && query.sort !== "price-asc") {
    params.set("sort", query.sort);
  }

  return params;
}

export function queryToFilters(
  query: CatalogQuery,
  lockedCategory?: CategorySlug,
): CatalogFilters {
  const band = PRICE_BANDS.find((item) => item.slug === query.price);

  return {
    category:
      lockedCategory ?? (query.category.length ? query.category : undefined),
    color: query.color,
    size: query.size,
    inStock: query.inStock || undefined,
    minPrice: band?.minPrice,
    maxPrice: band?.maxPrice,
  };
}

export function countActiveFilters(
  query: CatalogQuery,
  options: { includeCategory: boolean },
): number {
  let count = 0;
  if (options.includeCategory) {
    count += query.category.length;
  }
  if (query.color) {
    count += 1;
  }
  if (query.size) {
    count += 1;
  }
  if (query.price) {
    count += 1;
  }
  if (query.inStock) {
    count += 1;
  }
  return count;
}

export function emptyCatalogQuery(
  sort: CatalogSort = "price-asc",
): CatalogQuery {
  return {
    category: [],
    inStock: false,
    sort,
  };
}
