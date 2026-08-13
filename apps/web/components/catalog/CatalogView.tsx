"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import type { CatalogQuery, Category, CategorySlug } from "@/lib/catalog";
import {
  catalogQueryToSearchParams,
  countActiveFilters,
  emptyCatalogQuery,
  filter,
  fromUrlSearchParams,
  PAGE_SIZE,
  PRODUCTS,
  parseCatalogSearchParams,
  queryToFilters,
  SORT_OPTIONS,
  sort,
  uniqueColors,
  uniqueSizes,
} from "@/lib/catalog";

import { TrackViewItemList } from "../analytics/TrackViewItemList";
import { FilterIcon } from "../layout/icons";
import { ProductGrid } from "../product/ProductGrid";
import type { Crumb } from "./Breadcrumb";
import { Breadcrumb } from "./Breadcrumb";
import { CatalogFilters } from "./CatalogFilters";
import { FilterSheet } from "./FilterSheet";

type CatalogViewProps = {
  title: string;
  description: string;
  crumbs: readonly Crumb[];
  lockedCategory?: Category;
};

export function CatalogView({
  title,
  description,
  crumbs,
  lockedCategory,
}: CatalogViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const sortId = useId();
  const queryKey = searchParams.toString();
  const seenQuery = useRef(queryKey);

  if (seenQuery.current !== queryKey) {
    seenQuery.current = queryKey;
    setVisible(PAGE_SIZE);
  }

  const query = useMemo(
    () => parseCatalogSearchParams(fromUrlSearchParams(searchParams)),
    [searchParams],
  );

  const scoped = useMemo(() => {
    if (!lockedCategory) {
      return PRODUCTS;
    }
    return PRODUCTS.filter((item) => item.category === lockedCategory.slug);
  }, [lockedCategory]);

  const products = useMemo(() => {
    const locked = lockedCategory?.slug as CategorySlug | undefined;
    return sort(filter(scoped, queryToFilters(query, locked)), query.sort);
  }, [lockedCategory, query, scoped]);

  const colors = useMemo(() => uniqueColors(scoped), [scoped]);
  const sizes = useMemo(() => uniqueSizes(scoped), [scoped]);
  const showCategory = !lockedCategory;
  const activeCount = countActiveFilters(query, {
    includeCategory: showCategory,
  });

  const replaceQuery = useCallback(
    (next: CatalogQuery) => {
      const params = catalogQueryToSearchParams(next);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  const shown = products.slice(0, visible);
  const hasMore = visible < products.length;
  const countLabel =
    products.length === 1 ? "1 resultado" : `${products.length} resultados`;

  return (
    <div className="px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-8">
      <TrackViewItemList name={title} products={products} />
      <Breadcrumb items={crumbs} />
      <h1 className="text-ink mt-3.5 text-[2.15rem] uppercase tracking-[0.04em] sm:text-4xl">
        {title}
      </h1>
      <p className="text-secondary mt-2 text-[13px]">{description}</p>

      <div className="border-surface-muted mt-5 flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink text-[13px] font-semibold">{countLabel}</p>
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            className="border-surface-muted bg-surface-raised text-ink inline-flex shrink-0 items-center gap-2 border px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <FilterIcon className="size-4" />
            Filtros
            {activeCount > 0 ? (
              <span className="bg-brand font-display text-surface-raised px-1.5 py-0.5 text-[10px]">
                {activeCount}
              </span>
            ) : null}
          </button>
          <label htmlFor={sortId} className="sr-only">
            Ordenar
          </label>
          <select
            id={sortId}
            value={query.sort}
            className="border-surface-muted bg-surface-raised text-ink min-w-0 flex-1 border px-3 py-2 text-xs font-medium sm:flex-none"
            onChange={(event) =>
              replaceQuery({
                ...query,
                sort: event.target.value as CatalogQuery["sort"],
              })
            }
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex items-start gap-10">
        <aside className="hidden w-[220px] shrink-0 lg:block">
          <CatalogFilters
            query={query}
            colors={colors}
            sizes={sizes}
            showCategory={showCategory}
            onChange={replaceQuery}
            onClear={() => replaceQuery(emptyCatalogQuery(query.sort))}
          />
        </aside>

        <div className="min-w-0 flex-1">
          {products.length === 0 ? (
            <p className="text-secondary py-16 text-sm">
              No hay productos que coincidan con los filtros.
            </p>
          ) : (
            <ProductGrid products={shown} />
          )}

          {hasMore ? (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                className="border-brand text-brand hover:bg-brand hover:text-surface-raised border bg-transparent px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                onClick={() => setVisible((current) => current + PAGE_SIZE)}
              >
                Cargar más
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <FilterSheet open={open} onClose={() => setOpen(false)}>
        <CatalogFilters
          query={query}
          colors={colors}
          sizes={sizes}
          showCategory={showCategory}
          onChange={replaceQuery}
          onClear={() => replaceQuery(emptyCatalogQuery(query.sort))}
        />
      </FilterSheet>
    </div>
  );
}
