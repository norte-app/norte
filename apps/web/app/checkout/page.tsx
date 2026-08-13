import type { Metadata } from "next";

import { CheckoutView } from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Completá tus datos y confirmá el pedido. Compra como invitado.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
