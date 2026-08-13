"use client";

import type { CatalogQuery, ProductColor, ProductSize } from "@/lib/catalog";
import { CATEGORIES, formatSize, PRICE_BANDS } from "@/lib/catalog";

type CatalogFiltersProps = {
  query: CatalogQuery;
  colors: readonly ProductColor[];
  sizes: readonly ProductSize[];
  showCategory: boolean;
  onChange: (next: CatalogQuery) => void;
  onClear: () => void;
};

function toggleCategory(
  query: CatalogQuery,
  slug: CatalogQuery["category"][number],
) {
  const selected = query.category.includes(slug)
    ? query.category.filter((item) => item !== slug)
    : [...query.category, slug];
  return { ...query, category: selected };
}

export function CatalogFilters({
  query,
  colors,
  sizes,
  showCategory,
  onChange,
  onClear,
}: CatalogFiltersProps) {
  return (
    <div>
      <button
        type="button"
        className="text-secondary hover:text-ink mb-5 text-xs font-semibold"
        onClick={onClear}
      >
        Limpiar filtros
      </button>

      {showCategory ? (
        <fieldset className="mb-6">
          <legend className="text-ink mb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em]">
            Categoría
          </legend>
          <ul className="flex flex-col gap-2">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-brand size-[15px]"
                    checked={query.category.includes(category.slug)}
                    onChange={() =>
                      onChange(toggleCategory(query, category.slug))
                    }
                  />
                  <span className="text-ink text-[13px] font-medium">
                    {category.name}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      <fieldset className="mb-6">
        <legend className="text-ink mb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em]">
          Talle
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((size) => {
            const selected = query.size === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={selected}
                className={
                  selected
                    ? "border-brand bg-brand text-surface-raised min-w-[38px] border px-2.5 py-1.5 text-xs font-semibold"
                    : "border-surface-muted bg-surface-raised text-ink hover:border-brand min-w-[38px] border px-2.5 py-1.5 text-xs font-semibold"
                }
                onClick={() =>
                  onChange({
                    ...query,
                    size: selected ? undefined : size,
                  })
                }
              >
                {formatSize(size)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mb-6">
        <legend className="text-ink mb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em]">
          Color
        </legend>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => {
            const selected = query.color === color.slug;
            return (
              <button
                key={color.slug}
                type="button"
                title={color.name}
                aria-pressed={selected}
                aria-label={color.name}
                className={
                  selected
                    ? "border-brand size-6 rounded-full border-2"
                    : "border-surface-muted size-6 rounded-full border-2"
                }
                style={{ backgroundColor: color.hex }}
                onClick={() =>
                  onChange({
                    ...query,
                    color: selected ? undefined : color.slug,
                  })
                }
              />
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mb-6">
        <legend className="text-ink mb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em]">
          Precio
        </legend>
        <ul className="flex flex-col gap-2">
          {PRICE_BANDS.map((band) => (
            <li key={band.slug}>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="price-band"
                  className="accent-brand size-[15px]"
                  checked={query.price === band.slug}
                  onChange={() => onChange({ ...query, price: band.slug })}
                />
                <span className="text-ink text-[13px] font-medium">
                  {band.label}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          className="accent-brand size-[15px]"
          checked={query.inStock}
          onChange={() => onChange({ ...query, inStock: !query.inStock })}
        />
        <span className="text-ink text-[13px] font-medium">Solo con stock</span>
      </label>
    </div>
  );
}
