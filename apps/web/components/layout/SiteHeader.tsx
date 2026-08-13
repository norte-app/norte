import Link from "next/link";

import { PRIMARY_NAV } from "@/lib/site-nav";

import { CartLink } from "./CartLink";
import { MobileMenu } from "./MobileMenu";
import { SiteSearch } from "./SiteSearch";

function Wordmark() {
  return (
    <Link
      href="/"
      className="font-display text-ink text-[1.5rem] font-bold uppercase leading-none tracking-[0.1em] md:text-[1.75rem]"
    >
      NORTE
    </Link>
  );
}

function Actions() {
  return (
    <div className="flex items-center gap-2 md:gap-4">
      <SiteSearch />
      <CartLink />
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="border-surface-muted bg-surface-raised/95 sticky top-0 z-30 border-b pt-[env(safe-area-inset-top)] backdrop-blur-sm">
      <div className="mx-auto grid h-14 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 md:hidden">
        <div className="justify-self-start">
          <MobileMenu />
        </div>
        <Wordmark />
        <div className="justify-self-end">
          <Actions />
        </div>
      </div>

      <div className="mx-auto hidden h-16 w-full max-w-[1440px] items-center px-8 md:flex lg:px-10">
        <Wordmark />
        <nav aria-label="Principal" className="ml-10 flex min-w-0 flex-1">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink hover:text-brand text-[13px] font-semibold uppercase tracking-[0.16em]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pl-1">
              <Link
                href="/sobre"
                className="border-brand text-brand inline-flex items-center rounded-full border px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.06em]"
              >
                Sobre NORTE
              </Link>
            </li>
          </ul>
        </nav>
        <Actions />
      </div>
    </header>
  );
}
