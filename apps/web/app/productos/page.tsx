import type { Metadata } from "next";
import { Suspense } from "react";

import { CatalogView } from "@/components/catalog/CatalogView";

export const metadata: Metadata = {
  title: "Productos",
  description: "Ropa y accesorios de diseño local. Todo el catálogo NORTE.",
};

function CatalogFallback() {
  return (
    <div className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pt-8">
      <p className="text-secondary text-xs">Inicio / Productos</p>
      <h1 className="text-ink mt-3.5 text-4xl uppercase tracking-[0.04em]">
        Productos
      </h1>
      <p className="text-secondary mt-2 text-[13px]">Cargando catálogo…</p>
    </div>
  );
}

export default function ProductosPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogView
        title="Productos"
        description="Ropa y accesorios de diseño local."
        crumbs={[{ label: "Productos" }]}
      />
    </Suspense>
  );
}
