import { type RenderOptions, render } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";

import { CartProvider } from "@/lib/cart";

function Providers({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}

export function renderWithCart(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) {
  return render(ui, { wrapper: Providers, ...options });
}
