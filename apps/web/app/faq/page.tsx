import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Pagos, envíos, cambios y cómo comprar en NORTE.",
};

const QUESTIONS = [
  {
    q: "¿Cómo compro?",
    a: "Elegí la prenda, color y talle, agregala al carrito y seguí a checkout. No hace falta crear cuenta.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Tarjeta, Mercado Pago o transferencia. No cargamos el número de tarjeta en el sitio: el cobro se confirma después del pedido.",
  },
  {
    q: "¿Cuánto tarda el envío?",
    a: "Entre 3 y 7 días hábiles a todo el país, una vez acreditado el pago.",
  },
  {
    q: "¿Puedo cambiar de talle?",
    a: "Sí. Tenés 30 días si la prenda está sin uso y con etiquetas. El envío del cambio es a tu cargo, salvo falla nuestra.",
  },
  {
    q: "¿Hacen envíos al exterior?",
    a: "Por ahora solo enviamos dentro de Argentina y operamos en pesos (ARS).",
  },
] as const;

export default function FaqPage() {
  return (
    <StaticPage
      title="Preguntas frecuentes"
      lead="Lo esencial para comprar sin vueltas."
    >
      {QUESTIONS.map((item) => (
        <div key={item.q}>
          <h2 className="text-ink text-lg uppercase tracking-[0.04em]">
            {item.q}
          </h2>
          <p className="mt-2">{item.a}</p>
        </div>
      ))}
    </StaticPage>
  );
}
