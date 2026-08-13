import { CATEGORIES } from "./catalog/categories";

export type NavLink = {
  href: string;
  label: string;
};

export const PRIMARY_NAV: readonly NavLink[] = CATEGORIES.map((category) => ({
  href: category.href,
  label: category.name.toUpperCase(),
}));

export const FOOTER_HELP: readonly NavLink[] = [
  { href: "/envios", label: "Envíos" },
  { href: "/cambios", label: "Cambios y devoluciones" },
  { href: "/guia-de-talles", label: "Guía de talles" },
  { href: "/faq", label: "Preguntas frecuentes" },
];

export const FOOTER_INSTITUTIONAL: readonly NavLink[] = [
  { href: "/sobre", label: "Sobre NORTE" },
  { href: "/terminos", label: "Términos y condiciones" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/contacto", label: "Contacto" },
];

export const FOOTER_SOCIAL: readonly NavLink[] = [
  { href: "https://www.instagram.com/", label: "Instagram" },
  { href: "https://www.tiktok.com/", label: "TikTok" },
  { href: "https://github.com/norte-app/norte", label: "GitHub" },
];

export const PAYMENT_METHODS = ["VISA", "MASTER", "MP"] as const;
