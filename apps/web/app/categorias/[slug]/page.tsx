import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CatalogView } from "@/components/catalog/CatalogView";
import { CATEGORIES, getCategoryBySlug } from "@/lib/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/categorias/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Categoría" };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/categorias/[slug]">) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pt-8">
          <h1 className="text-ink text-4xl uppercase tracking-[0.04em]">
            {category.name}
          </h1>
        </div>
      }
    >
      <CatalogView
        title={category.name}
        description={category.description}
        crumbs={[{ href: category.href, label: category.name }]}
        lockedCategory={category}
      />
    </Suspense>
  );
}
