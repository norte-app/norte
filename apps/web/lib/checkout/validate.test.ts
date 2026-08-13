import { describe, expect, it } from "vitest";

import { EMPTY_CHECKOUT_FORM, validateCheckoutForm } from "./validate";

const valid = {
  name: "Ana",
  lastName: "Pérez",
  email: "ana@norte.test",
  phone: "11 5555-1234",
  address: "Defensa 123",
  postalCode: "1065",
  payment: "tarjeta" as const,
};

describe("validateCheckoutForm", () => {
  it("accepts a complete guest order", () => {
    expect(validateCheckoutForm(valid)).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateCheckoutForm(EMPTY_CHECKOUT_FORM);
    expect(errors).toEqual({
      name: "Ingresá tu nombre",
      lastName: "Ingresá tu apellido",
      email: "Ingresá un email válido",
      phone: "Ingresá un teléfono de contacto",
      address: "Ingresá la dirección",
      postalCode: "Ingresá el código postal",
      payment: "Elegí un medio de pago",
    });
  });

  it("rejects invalid email, short phone and short postal code", () => {
    expect(validateCheckoutForm({ ...valid, email: "ana@" }).email).toBe(
      "Ingresá un email válido",
    );
    expect(validateCheckoutForm({ ...valid, phone: "123" }).phone).toBe(
      "Ingresá un teléfono de contacto",
    );
    expect(
      validateCheckoutForm({ ...valid, postalCode: "12" }).postalCode,
    ).toBe("Ingresá el código postal");
  });

  it("trims required text fields", () => {
    expect(validateCheckoutForm({ ...valid, name: "   " }).name).toBe(
      "Ingresá tu nombre",
    );
  });
});
