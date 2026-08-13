import type { Metadata } from "next";

import { StaticPage } from "@/components/content/StaticPage";

export const metadata: Metadata = {
  title: "Envíos",
  description: "Envíos a todo el país en 3 a 7 días hábiles.",
};

export default function EnviosPage() {
  return (
    <StaticPage
      title="Envíos"
      lead="Enviamos a toda la Argentina. El costo se confirma en el checkout según destino."
    >
      <p>
        El plazo de entrega es de 3 a 7 días hábiles desde que el pago está
        acreditado. En ciudades principales suele llegar más cerca de los 3
        días; el interior puede tomar el rango completo.
      </p>
      <p>
        Cuando el pedido sale del taller te llega un mail con el número de
        seguimiento. Si falta algún dato de la dirección, te contactamos antes
        de despachar.
      </p>
      <p>
        Por ahora el envío se calcula al confirmar el pedido. No hay retiro en
        local en esta etapa.
      </p>
    </StaticPage>
  );
}
