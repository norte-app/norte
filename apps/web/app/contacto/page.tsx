import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribinos por pedidos, cambios o cualquier consulta.",
};

export default function ContactoPage() {
  return (
    <StaticPage
      title="Contacto"
      lead="Atendemos consultas de pedidos, talles y cambios."
    >
      <p>
        Email:{" "}
        <a
          className="hover:text-brand underline"
          href="mailto:hola@norte.com.ar"
        >
          hola@norte.com.ar
        </a>
      </p>
      <p>
        Instagram:{" "}
        <a
          className="hover:text-brand underline"
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer noopener"
        >
          @norte
        </a>
      </p>
      <p>
        Incluí el número de pedido si ya compraste. Respondemos en días hábiles.
      </p>
    </StaticPage>
  );
}
