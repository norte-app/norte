import { describe, expect, it } from "vitest";

import {
  FOOTER_HELP,
  FOOTER_INSTITUTIONAL,
  FOOTER_SOCIAL,
  PAYMENT_METHODS,
  PRIMARY_NAV,
} from "./site-nav";

describe("site navigation", () => {
  it("uses the four categories as primary nav", () => {
    expect(PRIMARY_NAV.map((item) => item.label)).toEqual([
      "REMERAS",
      "BUZOS",
      "PANTALONES",
      "ACCESORIOS",
    ]);
    expect(PRIMARY_NAV.some((item) => item.href.includes("camperas"))).toBe(
      false,
    );
  });

  it("keeps footer columns and payment badges", () => {
    expect(FOOTER_HELP.map((item) => item.href)).toEqual([
      "/envios",
      "/cambios",
      "/guia-de-talles",
      "/faq",
    ]);
    expect(FOOTER_INSTITUTIONAL[0]).toEqual({
      href: "/sobre",
      label: "Sobre NORTE",
    });
    expect(FOOTER_SOCIAL.map((item) => item.label)).toEqual([
      "Instagram",
      "TikTok",
      "GitHub",
    ]);
    expect(PAYMENT_METHODS).toEqual(["VISA", "MASTER", "MP"]);
  });
});
