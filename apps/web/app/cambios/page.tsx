import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Cambios y devoluciones",
  description: "30 días para cambiar talle o producto, sin vueltas.",
};

export default function CambiosPage() {
  return (
    <StaticPage
      title="Cambios y devoluciones"
      lead="Tenés 30 días para cambiar talle o llevarte otra prenda."
    >
      <p>
        El producto tiene que estar sin uso, con etiquetas y en su empaque
        original. El plazo corre desde que recibís el pedido.
      </p>
      <p>
        El costo de reenvío del cambio corre por tu cuenta, salvo que se trate
        de una falla nuestra o de un error en el despacho. En ese caso nos
        hacemos cargo.
      </p>
      <p>
        Escribinos a{" "}
        <a
          className="hover:text-brand underline"
          href="mailto:hola@norte.com.ar"
        >
          hola@norte.com.ar
        </a>{" "}
        con el número de pedido y, si aplica, una foto. Coordinamos el cambio
        desde ahí.
      </p>
    </StaticPage>
  );
}
