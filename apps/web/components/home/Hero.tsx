import Link from "next/link";

export function Hero() {
  return (
    <section className="media-ph-hero relative flex min-h-[22rem] items-end sm:min-h-[28rem] lg:h-[620px] lg:min-h-0">
      <span className="text-secondary absolute left-4 top-4 font-mono text-[11px] leading-snug">
        imagen de campaña — foto editorial
      </span>
      <div className="max-w-[32rem] px-4 pb-8 sm:px-6 sm:pb-10 lg:px-14 lg:pb-14">
        <h1 className="text-ink text-[2.35rem] uppercase leading-[1.05] tracking-[0.04em] sm:text-5xl lg:text-[3.6rem]">
          Diseño con actitud
        </h1>
        <p className="text-ink mt-3.5 max-w-sm text-[15px] leading-relaxed">
          Ropa y accesorios de diseño local, para quien no se viste igual que
          todos.
        </p>
        <Link
          href="/productos"
          className="bg-brand mt-6 inline-flex px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-white"
        >
          Ver colección
        </Link>
      </div>
    </section>
  );
}
