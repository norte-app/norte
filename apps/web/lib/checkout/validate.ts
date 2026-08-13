export type PaymentMethod = "tarjeta" | "mercadopago" | "transferencia";

export type CheckoutForm = {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  payment: PaymentMethod | "";
};

export type FieldErrors = Partial<Record<keyof CheckoutForm, string>>;

export const EMPTY_CHECKOUT_FORM: CheckoutForm = {
  name: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  postalCode: "",
  payment: "",
};

export const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  tarjeta: "Tarjeta",
  mercadopago: "Mercado Pago",
  transferencia: "Transferencia",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckoutForm(values: CheckoutForm): FieldErrors {
  const next: FieldErrors = {};

  if (!values.name.trim()) {
    next.name = "Ingresá tu nombre";
  }
  if (!values.lastName.trim()) {
    next.lastName = "Ingresá tu apellido";
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email)) {
    next.email = "Ingresá un email válido";
  }
  if (!values.phone.trim() || values.phone.replace(/\D/g, "").length < 8) {
    next.phone = "Ingresá un teléfono de contacto";
  }
  if (!values.address.trim()) {
    next.address = "Ingresá la dirección";
  }
  if (!values.postalCode.trim() || values.postalCode.trim().length < 4) {
    next.postalCode = "Ingresá el código postal";
  }
  if (!values.payment) {
    next.payment = "Elegí un medio de pago";
  }

  return next;
}
