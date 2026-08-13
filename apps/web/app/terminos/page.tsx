import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso y compra en la tienda NORTE.",
};

export default function TerminosPage() {
  return (
    <StaticPage
      title="Términos y condiciones"
      lead="Al usar este sitio y confirmar un pedido aceptás estas condiciones."
    >
      <p>
        NORTE vende ropa y accesorios en Argentina, en pesos argentinos. Las
        compras se realizan como invitado. El pedido queda registrado cuando
        confirmás los datos de contacto, la dirección y el medio de pago.
      </p>
      <p>
        Los precios publicados incluyen impuestos cuando corresponde y pueden
        cambiar sin previo aviso hasta que el pedido esté confirmado. El stock
        se valida por variante: no se aceptan cantidades por encima de lo
        disponible.
      </p>
      <p>
        El envío se coordina después del checkout. Los plazos publicados son
        estimados. Los cambios siguen la política de 30 días publicada en
        Cambios y devoluciones.
      </p>
      <p>
        Estas condiciones pueden actualizarse. La versión vigente es la que está
        publicada en esta página al momento de confirmar el pedido.
      </p>
    </StaticPage>
  );
}
