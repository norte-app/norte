import { Benefits } from "@/components/home/Benefits";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { Hero } from "@/components/home/Hero";
import { ProductRail } from "@/components/home/ProductRail";
import { featured, newest, PRODUCTS } from "@/lib/catalog";

export default function HomePage() {
  const novedades = newest(PRODUCTS, 4);
  const destacados = featured(PRODUCTS, 4);

  return (
    <>
      <Hero />
      <ProductRail
        title="Novedades"
        href="/productos?sort=newest"
        products={novedades}
      />
      <ProductRail
        title="Destacados"
        href="/productos?sort=featured"
        products={destacados}
      />
      <CategoryGrid />
      <Benefits />
    </>
  );
}
