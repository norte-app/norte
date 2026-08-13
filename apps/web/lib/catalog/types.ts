export type CategorySlug = "remeras" | "buzos" | "pantalones" | "accesorios";

export type ApparelSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type AccessorySize = "UNICO";

export type ProductSize = ApparelSize | AccessorySize;

export type ProductColor = {
  slug: string;
  name: string;
  hex: string;
};

export type ProductVariant = {
  id: string;
  sku: string;
  color: ProductColor;
  size: ProductSize;
  stock: number;
  price: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  materials: string;
  category: CategorySlug;
  brand: string;
  images: string[];
  featured: boolean;
  createdAt: string;
  variants: ProductVariant[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  href: string;
  description: string;
};

export type PriceBand = {
  slug: string;
  label: string;
  minPrice?: number;
  maxPrice?: number;
};

export type CatalogFilters = {
  category?: CategorySlug | readonly CategorySlug[];
  color?: string;
  size?: ProductSize;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
};

export type CatalogSort =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc"
  | "newest";
