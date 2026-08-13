import type { Metadata } from "next";

import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisá tu pedido NORTE antes de finalizar la compra.",
};

export default function CarritoPage() {
  return <CartView />;
}
