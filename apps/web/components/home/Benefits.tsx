import Link from "next/link";

import { MediaPlaceholder } from "../ui/MediaPlaceholder";

const BENEFITS = [
  {
    title: "Envíos a todo el país",
    detail: "Recibilo en 3 a 7 días hábiles",
    shape: "circle",
  },
  {
    title: "Cambios sin vueltas",
    detail: "30 días para cambiar tu talle",
    shape: "square",
  },
  {
    title: "Pago seguro",
    detail: "Tarjeta, Mercado Pago o transferencia",
    shape: "circle",
  },
  {
    title: "Diseño local",
    detail: "Piezas propias y curaduría afín",
    shape: "square",
  },
] as const;

export function Benefits() {
  return (
    <>
      <section className="bg-surface-tint px-4 py-8 sm:px-6 sm:py-12 lg:flex lg:items-center lg:gap-12 lg:px-14 lg:py-16">
        <MediaPlaceholder
          tone="editorial"
          label="foto editorial"
          className="h-56 w-full lg:h-80 lg:flex-1"
        />
        <div className="mt-6 max-w-md lg:mt-0 lg:flex-1">
          <h2 className="text-ink text-[1.25rem] uppercase leading-tight tracking-[0.04em]">
            Diseño local, hecho para durar
          </h2>
          <p className="text-ink mt-4 text-[15px] leading-relaxed">
            Nacimos hace cinco años en Instagram con una idea simple: piezas
            propias y una curaduría de marcas afines para quienes eligen calidad
            por sobre volumen. Seguimos siendo ese local de barrio que sabe de
            diseño.
          </p>
          <Link
            href="/sobre"
            className="text-brand mt-5 inline-block text-xs font-semibold uppercase tracking-[0.08em] hover:underline"
          >
            Sobre NORTE
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-x-4 gap-y-8 px-4 py-8 text-center sm:px-6 sm:py-12 lg:grid-cols-4 lg:gap-6 lg:px-14 lg:py-16">
        {BENEFITS.map((item) => (
          <div key={item.title}>
            <div className="border-brand mx-auto mb-3 flex size-10 items-center justify-center rounded-full border-[1.5px]">
              <span
                className={
                  item.shape === "circle"
                    ? "bg-brand size-3.5 rounded-full"
                    : "bg-brand size-3.5"
                }
              />
            </div>
            <h3 className="text-ink text-[14px] font-semibold">{item.title}</h3>
            <p className="text-secondary mt-1 text-[12px] leading-snug">
              {item.detail}
            </p>
          </div>
        ))}
      </section>
    </>
  );
}
