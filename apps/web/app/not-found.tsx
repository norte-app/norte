import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-14">
      <p className="text-secondary text-xs uppercase tracking-[0.2em]">404</p>
      <h1 className="text-ink mt-3 text-4xl uppercase tracking-[0.06em]">
        No encontramos esa página
      </h1>
      <p className="text-mute mt-4 max-w-md text-sm">
        El producto o la categoría no está en el catálogo. Volvé al inicio o
        recorré todos los productos.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="bg-brand px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
        >
          Ir al inicio
        </Link>
        <Link
          href="/productos"
          className="border-brand text-brand border px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
        >
          Ver productos
        </Link>
      </div>
    </section>
  );
}
