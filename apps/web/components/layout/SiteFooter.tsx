import Link from "next/link";

import {
  FOOTER_HELP,
  FOOTER_INSTITUTIONAL,
  FOOTER_SOCIAL,
  PAYMENT_METHODS,
} from "@/lib/site-nav";

import { GitHubIcon } from "./icons";

function FooterList({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="text-ink font-sans text-[11px] font-semibold uppercase tracking-[0.16em]">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((item) => {
          const external = item.href.startsWith("http");

          return (
            <li key={`${item.href}-${item.label}`}>
              <Link
                href={item.href}
                className="text-brand hover:text-secondary text-[13px]"
                {...(external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-surface-raised text-ink mt-auto border-t border-[#ecece8]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10 lg:py-14">
        <div>
          <p className="font-display text-ink text-[1.55rem] font-bold uppercase leading-none tracking-[0.08em]">
            NORTE
          </p>
          <p className="text-secondary mt-4 max-w-[16rem] text-[13px] leading-relaxed">
            Diseño local, ropa y accesorios propios más una curaduría de marcas
            afines. Buenos Aires, Argentina.
          </p>
        </div>
        <FooterList title="Ayuda" links={FOOTER_HELP} />
        <FooterList title="Institucional" links={FOOTER_INSTITUTIONAL} />
        <div>
          <h2 className="text-ink font-sans text-[11px] font-semibold uppercase tracking-[0.16em]">
            Seguinos
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {FOOTER_SOCIAL.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link
                  href={item.href}
                  className="text-brand hover:text-secondary inline-flex items-center gap-1.5 text-[13px]"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.label === "GitHub" ? (
                    <GitHubIcon className="size-3.5" />
                  ) : null}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[#ecece8]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p className="text-mute text-[11px]">
            © 2026 NORTE. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {PAYMENT_METHODS.map((method) => (
              <li
                key={method}
                className="text-mute border border-[#d8d8d4] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em]"
              >
                {method}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
