import type { Category, CategorySlug } from "./types";

export const CATEGORIES: readonly Category[] = [
  {
    slug: "remeras",
    name: "Remeras",
    href: "/categorias/remeras",
    description: "Básicos y estampados de algodón.",
  },
  {
    slug: "buzos",
    name: "Buzos",
    href: "/categorias/buzos",
    description: "Abrigo con identidad, para todos los días.",
  },
  {
    slug: "pantalones",
    name: "Pantalones",
    href: "/categorias/pantalones",
    description: "Cortes anchos y rectos, hechos para durar.",
  },
  {
    slug: "accesorios",
    name: "Accesorios",
    href: "/categorias/accesorios",
    description: "El detalle final de cada look.",
  },
] as const;

const CATEGORY_SLUGS = new Set<string>(CATEGORIES.map((item) => item.slug));

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_SLUGS.has(value);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}
