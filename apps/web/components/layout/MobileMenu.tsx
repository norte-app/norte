"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { PRIMARY_NAV } from "@/lib/site-nav";

import { CloseIcon, MenuIcon } from "./icons";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function getFocusable(root: HTMLElement | null): HTMLElement[] {
  if (!root) {
    return [];
  }

  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) => !element.hasAttribute("disabled") && element.tabIndex !== -1,
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const previousPathname = useRef(pathname);
  const titleId = useId();
  const dialogId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (previousPathname.current !== pathname) {
    previousPathname.current = pathname;
    setOpen(false);
  }

  useEffect(() => {
    if (wasOpen.current && !open) {
      buttonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = getFocusable(dialogRef.current);
    focusables[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const items = getFocusable(dialogRef.current);
      if (items.length === 0) {
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const drawer =
    mounted &&
    createPortal(
      <>
        {open ? (
          <button
            type="button"
            className="bg-ink/45 fixed inset-0 z-40 md:hidden"
            aria-label="Cerrar menú"
            tabIndex={-1}
            onClick={() => setOpen(false)}
          />
        ) : null}

        <div
          ref={dialogRef}
          id={dialogId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-hidden={!open}
          hidden={!open}
          {...(!open ? { inert: true } : {})}
          className={
            open
              ? "bg-surface-raised fixed inset-y-0 left-0 z-50 flex w-full max-w-[20.5rem] flex-col pt-[env(safe-area-inset-top)] shadow-[4px_0_24px_rgba(23,23,23,0.12)] md:hidden"
              : "hidden"
          }
        >
          <div className="border-surface-muted flex items-center justify-between border-b px-4 py-3">
            <h2
              id={titleId}
              className="font-display text-brand text-lg tracking-[0.16em]"
            >
              Menú
            </h2>
            <button
              type="button"
              className="text-ink flex size-11 items-center justify-center"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <nav
            aria-label="Categorías"
            className="flex-1 overflow-y-auto px-2 py-4"
          >
            <ul className="flex flex-col">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-display text-ink block min-h-11 px-4 py-3 text-xl font-semibold uppercase tracking-[0.08em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/sobre"
                  className="font-display text-brand block min-h-11 px-4 py-3 text-xl font-semibold uppercase tracking-[0.08em]"
                >
                  Sobre NORTE
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </>,
      document.body,
    );

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="text-ink relative z-20 flex size-11 items-center justify-center"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <CloseIcon className="size-5" />
        ) : (
          <MenuIcon className="size-5" />
        )}
      </button>
      {drawer}
    </div>
  );
}
