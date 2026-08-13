import type {
  ApparelSize,
  Product,
  ProductColor,
  ProductSize,
  ProductVariant,
} from "./types";

const COLOR_NEGRO: ProductColor = {
  slug: "negro",
  name: "Negro",
  hex: "#171717",
};

const COLOR_PETROL: ProductColor = {
  slug: "petrol",
  name: "Petrol",
  hex: "#1E4E5F",
};

const COLOR_NIEBLA: ProductColor = {
  slug: "niebla",
  name: "Niebla",
  hex: "#5B7C99",
};

const COLOR_ARENA: ProductColor = {
  slug: "arena",
  name: "Arena",
  hex: "#D9E0E6",
};

const COLOR_HUESO: ProductColor = {
  slug: "hueso",
  name: "Hueso",
  hex: "#FCFCFB",
};

const COLOR_OXIDO: ProductColor = {
  slug: "oxido",
  name: "Óxido",
  hex: "#B5651D",
};

const APPAREL_SIZES: readonly ApparelSize[] = ["S", "M", "L", "XL"];

const COLOR_SKU: Record<string, string> = {
  negro: "NEG",
  petrol: "PTR",
  niebla: "NIE",
  arena: "ARE",
  hueso: "HUE",
  oxido: "OXI",
};

function variantId(
  skuPrefix: string,
  colorSlug: string,
  size: ProductSize,
): string {
  return `${skuPrefix}-${colorSlug}-${size}`.toLowerCase();
}

function variantSku(
  skuPrefix: string,
  colorSlug: string,
  size: ProductSize,
): string {
  const colorCode = COLOR_SKU[colorSlug] ?? colorSlug.slice(0, 3).toUpperCase();
  return `${skuPrefix}-${colorCode}-${size}`;
}

function apparelVariants(input: {
  skuPrefix: string;
  colors: readonly ProductColor[];
  price: number;
  stockFor?: (colorSlug: string, size: ProductSize) => number;
}): ProductVariant[] {
  return input.colors.flatMap((color) =>
    APPAREL_SIZES.map((size) => ({
      id: variantId(input.skuPrefix, color.slug, size),
      sku: variantSku(input.skuPrefix, color.slug, size),
      color,
      size,
      price: input.price,
      stock: input.stockFor?.(color.slug, size) ?? 8,
    })),
  );
}

function accessoryVariants(input: {
  skuPrefix: string;
  colors: readonly ProductColor[];
  price: number;
  stockFor?: (colorSlug: string) => number;
}): ProductVariant[] {
  return input.colors.map((color) => ({
    id: variantId(input.skuPrefix, color.slug, "UNICO"),
    sku: variantSku(input.skuPrefix, color.slug, "UNICO"),
    color,
    size: "UNICO" as const,
    price: input.price,
    stock: input.stockFor?.(color.slug) ?? 12,
  }));
}

export const PRODUCTS: readonly Product[] = [
  {
    id: "prod_remera-oversize-cardal",
    slug: "remera-oversize-cardal",
    name: "Remera Oversize Cardal",
    description:
      "Remera oversize de algodón. Corte holgado, hombro caído y cuello rib. Pieza esencial del guardarropa NORTE.",
    materials: "100% algodón peinado, 220 g/m². Lavado suave.",
    category: "remeras",
    brand: "NORTE",
    images: [],
    featured: true,
    createdAt: "2026-03-12",
    variants: apparelVariants({
      skuPrefix: "NORTE-REM-CAR",
      colors: [COLOR_NEGRO, COLOR_PETROL, COLOR_HUESO],
      price: 1290,
      stockFor: (color, size) => {
        if (color === "hueso" && size === "XL") return 0;
        if (color === "petrol" && size === "S") return 2;
        return 10;
      },
    }),
  },
  {
    id: "prod_campera-rompevientos-cerro",
    slug: "campera-rompevientos-cerro",
    name: "Campera Rompevientos Cerro",
    description:
      "Rompevientos liviano con capucha y cierre frontal. Pensado para viento y llovizna, no es un buzo: es campera.",
    materials: "Nylon ripstop con recubrimiento. Forro de malla.",
    category: "buzos",
    brand: "NORTE",
    images: [],
    featured: true,
    createdAt: "2026-04-02",
    variants: apparelVariants({
      skuPrefix: "NORTE-CAM-CER",
      colors: [COLOR_PETROL, COLOR_NEGRO],
      price: 3490,
      stockFor: (color, size) => {
        if (color === "negro" && size === "S") return 0;
        return 6;
      },
    }),
  },
  {
    id: "prod_buzo-canguro-rambla",
    slug: "buzo-canguro-rambla",
    name: "Buzo Canguro Rambla",
    description:
      "Buzo canguro con capucha, bolsillo frontal y puños rib. Interior frisado para días frescos.",
    materials: "80% algodón, 20% poliéster. Frisa interior.",
    category: "buzos",
    brand: "NORTE",
    images: [],
    featured: true,
    createdAt: "2026-03-28",
    variants: apparelVariants({
      skuPrefix: "NORTE-BUZ-RAM",
      colors: [COLOR_NEGRO, COLOR_ARENA, COLOR_NIEBLA],
      price: 2690,
      stockFor: (color, size) => {
        if (color === "arena" && size === "L") return 1;
        return 7;
      },
    }),
  },
  {
    id: "prod_pantalon-cargo-pocitos",
    slug: "pantalon-cargo-pocitos",
    name: "Pantalón Cargo Pocitos",
    description:
      "Cargo de tiro medio con bolsillos laterales y ajuste en el bajo. Silueta recta, fácil de mover.",
    materials: "Algodón sarga. Botón y cierre metálicos.",
    category: "pantalones",
    brand: "NORTE",
    images: [],
    featured: true,
    createdAt: "2026-02-18",
    variants: apparelVariants({
      skuPrefix: "NORTE-PAN-POC",
      colors: [COLOR_NEGRO, COLOR_PETROL],
      price: 2290,
      stockFor: (_color, size) => (size === "XL" ? 3 : 9),
    }),
  },
  {
    id: "prod_gorro-de-lana-salto",
    slug: "gorro-de-lana-salto",
    name: "Gorro de Lana Salto",
    description:
      "Gorro de lana de punto cerrado. Un talle, abriga sin marcar. Ideal para entre temporada.",
    materials: "Lana merino y acrílico. Tejido de punto.",
    category: "accesorios",
    brand: "NORTE",
    images: [],
    featured: false,
    createdAt: "2026-05-04",
    variants: accessoryVariants({
      skuPrefix: "NORTE-ACC-SAL",
      colors: [COLOR_NEGRO, COLOR_OXIDO, COLOR_PETROL],
      price: 890,
      stockFor: (color) => (color === "oxido" ? 4 : 14),
    }),
  },
  {
    id: "prod_bolso-tote-ciudad-vieja",
    slug: "bolso-tote-ciudad-vieja",
    name: "Bolso Tote Ciudad Vieja",
    description:
      "Tote de lona reforzada con manijas largas. Entra una muda, un libro y el día.",
    materials: "Lona de algodón 12 oz. Costuras reforzadas.",
    category: "accesorios",
    brand: "NORTE",
    images: [],
    featured: false,
    createdAt: "2026-01-22",
    variants: accessoryVariants({
      skuPrefix: "NORTE-ACC-VIE",
      colors: [COLOR_NEGRO, COLOR_ARENA],
      price: 1590,
    }),
  },
  {
    id: "prod_remera-estampada-carnaval",
    slug: "remera-estampada-carnaval",
    name: "Remera Estampada Carnaval",
    description:
      "Remera de fit regular con estampa NORTE al pecho. Algodón suave, cuello rib.",
    materials: "100% algodón. Estampa al agua.",
    category: "remeras",
    brand: "NORTE",
    images: [],
    featured: false,
    createdAt: "2026-02-08",
    variants: apparelVariants({
      skuPrefix: "NORTE-REM-CRN",
      colors: [COLOR_HUESO, COLOR_NEGRO, COLOR_OXIDO],
      price: 1190,
      stockFor: (color, size) => {
        if (color === "oxido") return 0;
        if (size === "S") return 5;
        return 11;
      },
    }),
  },
  {
    id: "prod_campera-jean-bella-vista",
    slug: "campera-jean-bella-vista",
    name: "Campera Jean Bella Vista",
    description:
      "Campera de jean clásica, lavado medio y bolsillos de parche. Capa de abrigo urbana.",
    materials: "Denim 12 oz. Botones metálicos.",
    category: "buzos",
    brand: "NORTE",
    images: [],
    featured: false,
    createdAt: "2026-04-19",
    variants: apparelVariants({
      skuPrefix: "NORTE-CAM-BEL",
      colors: [COLOR_NIEBLA, COLOR_NEGRO],
      price: 3990,
      stockFor: (color, size) => {
        if (size === "XL") return 2;
        if (color === "niebla" && size === "M") return 1;
        return 5;
      },
    }),
  },
];
