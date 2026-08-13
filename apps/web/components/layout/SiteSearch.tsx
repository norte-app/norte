"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { formatPrice, getMinPrice, PRODUCTS, search } from "@/lib/catalog";

import { CloseIcon, SearchIcon } from "./icons";

const MAX_RESULTS = 6;

export function SiteSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listboxId = useId();
  const previousPathname = useRef(pathname);

  if (previousPathname.current !== pathname) {
    previousPathname.current = pathname;
    setOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }

  const results = useMemo(() => {
    if (!query.trim()) {
      return [];
    }
    return search(PRODUCTS, query).slice(0, MAX_RESULTS);
  }, [query]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function close() {
    setOpen(false);
    setActiveIndex(-1);
  }

  function goTo(slug: string) {
    close();
    setQuery("");
    router.push(`/productos/${slug}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      event.currentTarget.blur();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      }
      if (results.length === 0) {
        return;
      }
      setActiveIndex((current) =>
        current < results.length - 1 ? current + 1 : 0,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length === 0) {
        return;
      }
      setActiveIndex((current) =>
        current <= 0 ? results.length - 1 : current - 1,
      );
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const selected =
        (activeIndex >= 0 ? results[activeIndex] : results[0]) ?? null;
      if (selected) {
        goTo(selected.slug);
      }
    }
  }

  const activeId =
    activeIndex >= 0 && results[activeIndex]
      ? `${listboxId}-opt-${results[activeIndex].id}`
      : undefined;

  const inputProps = {
    type: "search" as const,
    value: query,
    placeholder: "Buscar productos",
    autoComplete: "off",
    role: "combobox" as const,
    "aria-expanded": open,
    "aria-controls": listboxId,
    "aria-autocomplete": "list" as const,
    "aria-activedescendant": activeId,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value);
      setActiveIndex(-1);
      setOpen(true);
    },
    onFocus: () => setOpen(true),
    onKeyDown,
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="text-ink flex size-10 items-center justify-center md:hidden"
        aria-label="Buscar"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) {
            requestAnimationFrame(() => mobileInputRef.current?.focus());
          }
        }}
      >
        <SearchIcon className="size-5" />
      </button>

      <search className="relative hidden w-56 md:block lg:w-72">
        <label htmlFor="site-search" className="sr-only">
          Buscar productos
        </label>
        <SearchIcon className="text-mute pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2" />
        <input
          id="site-search"
          className="text-ink placeholder:text-mute h-9 w-full rounded-full border-0 bg-[#f3f3f0] pl-9 pr-3 text-[13px]"
          {...inputProps}
        />
      </search>

      <div
        hidden={!open}
        aria-hidden={!open}
        {...(!open ? { inert: true } : {})}
        className={
          open
            ? "border-surface-muted bg-surface-raised fixed inset-x-3 top-[calc(3.5rem+env(safe-area-inset-top))] z-40 border shadow-[0_12px_32px_rgba(23,23,23,0.12)] md:absolute md:inset-x-auto md:right-0 md:top-full md:mt-2 md:w-64 lg:w-72"
            : "hidden"
        }
      >
        <div className="border-surface-muted flex items-center gap-2 border-b px-3 py-2 md:hidden">
          <SearchIcon className="text-mute size-4 shrink-0" />
          <label htmlFor="site-search-mobile" className="sr-only">
            Buscar productos
          </label>
          <input
            ref={mobileInputRef}
            id="site-search-mobile"
            className="text-ink placeholder:text-mute h-10 min-w-0 flex-1 bg-transparent text-sm"
            {...inputProps}
          />
          <button
            type="button"
            className="text-ink flex size-9 items-center justify-center"
            aria-label="Cerrar búsqueda"
            onClick={close}
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div id={listboxId} role="listbox" aria-label="Sugerencias">
          {results.map((product, index) => {
            const selected = index === activeIndex;
            return (
              <div
                key={product.id}
                id={`${listboxId}-opt-${product.id}`}
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                className={
                  selected
                    ? "border-surface-muted bg-surface-tint flex cursor-pointer items-baseline justify-between gap-3 border-t px-3 py-2.5 first:border-t-0"
                    : "border-surface-muted hover:bg-surface-tint flex cursor-pointer items-baseline justify-between gap-3 border-t px-3 py-2.5 first:border-t-0"
                }
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => goTo(product.slug)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    goTo(product.slug);
                  }
                }}
              >
                <span className="text-ink min-w-0 truncate text-[13px] font-semibold">
                  {product.name}
                </span>
                <span className="text-ink shrink-0 text-[13px] font-semibold">
                  {formatPrice(getMinPrice(product))}
                </span>
              </div>
            );
          })}
        </div>

        {query.trim() && results.length === 0 ? (
          <p className="text-secondary px-3 py-4 text-sm">
            No encontramos productos para “{query.trim()}”.
          </p>
        ) : null}

        {!query.trim() ? (
          <p className="text-secondary px-3 py-4 text-sm">
            Escribí para buscar en el catálogo.
          </p>
        ) : null}
      </div>
    </div>
  );
}
