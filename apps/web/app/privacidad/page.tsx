import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Cómo NORTE usa los datos que nos dejás al comprar.",
};

export default function PrivacidadPage() {
  return (
    <StaticPage
      title="Privacidad"
      lead="Usamos tus datos para preparar el pedido, contactarte y coordinar el envío."
    >
      <p>
        En el checkout pedimos nombre, apellido, email, teléfono, dirección y
        código postal. No solicitamos número de tarjeta ni almacenamos datos de
        pago sensibles en el sitio.
      </p>
      <p>
        El carrito se guarda en tu navegador (localStorage) para que no se
        pierda al recargar. No compartimos tu información con terceros salvo lo
        necesario para procesar el envío o el pago.
      </p>
      <p>
        Podés pedir la actualización o baja de tus datos escribiendo a{" "}
        <a
          className="hover:text-brand underline"
          href="mailto:hola@norte.com.ar"
        >
          hola@norte.com.ar
        </a>
        .
      </p>
    </StaticPage>
  );
}
