"use client";

import { useEffect, useId, useRef } from "react";

import { CloseIcon } from "../layout/icons";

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

type FilterSheetProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function FilterSheet({ open, onClose, children }: FilterSheetProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const dialogId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getFocusable(dialogRef.current)[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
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
  }, [open, onClose]);

  return (
    <div className="lg:hidden">
      {open ? (
        <button
          type="button"
          className="bg-ink/45 fixed inset-0 z-40"
          aria-label="Cerrar filtros"
          tabIndex={-1}
          onClick={onClose}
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
            ? "bg-surface-raised fixed inset-y-0 left-0 z-50 flex w-full max-w-[20.5rem] flex-col pt-[env(safe-area-inset-top)] shadow-[4px_0_24px_rgba(23,23,23,0.12)]"
            : "hidden"
        }
      >
        <div className="border-surface-muted flex items-center justify-between border-b px-4 py-3">
          <h2
            id={titleId}
            className="font-display text-brand text-lg tracking-[0.16em]"
          >
            Filtros
          </h2>
          <button
            type="button"
            className="text-ink flex size-11 items-center justify-center"
            aria-label="Cerrar filtros"
            onClick={onClose}
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-5">{children}</div>
      </div>
    </div>
  );
}
