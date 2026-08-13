import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TrackViewItem } from "@/components/analytics/TrackViewItem";
import { Breadcrumb } from "@/components/catalog/Breadcrumb";
import { ProductAccordions } from "@/components/product/ProductAccordions";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { getBySlug, getCategoryBySlug, PRODUCTS, related } from "@/lib/catalog";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getBySlug(slug);
  if (!product) {
    return { title: "Producto" };
  }
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const product = getBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const relatedProducts = related(product, 4);

  return (
    <article className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
      <TrackViewItem product={product} />
      <Breadcrumb
        items={[
          category
            ? { href: category.href, label: category.name }
            : { label: "Productos", href: "/productos" },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-14">
        <ProductGallery name={product.name} images={product.images} />
        <div>
          <ProductPurchase product={product} />
          <ProductAccordions
            description={product.description}
            materials={product.materials}
          />
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-ink mb-6 text-[1.25rem] uppercase tracking-[0.06em]">
            También te puede interesar
          </h2>
          <ProductGrid products={relatedProducts} columns="rail" />
        </section>
      ) : null}
    </article>
  );
}
