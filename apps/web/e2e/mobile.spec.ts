import { expect, test } from "@playwright/test";

test.describe("mobile storefront", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("header is compact and opens the menu", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("link", { name: "NORTE" }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Abrir menú" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Buscar" })).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Principal" }),
    ).toBeHidden();

    await page.getByRole("button", { name: "Abrir menú" }).click();
    await expect(page.getByRole("dialog", { name: "Menú" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "REMERAS" }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Sobre NORTE" }).last(),
    ).toBeVisible();

    await page
      .getByRole("dialog", { name: "Menú" })
      .getByRole("button", { name: "Cerrar menú" })
      .click();
    await expect(page.getByRole("dialog", { name: "Menú" })).toBeHidden();
  });

  test("home stacks rails in two columns without overflow", async ({
    page,
  }) => {
    await page.goto("/");

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);

    await expect(
      page.getByRole("heading", { name: /diseño con actitud/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Novedades" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Ver colección" }),
    ).toBeVisible();
  });

  test("catalog uses the filter sheet", async ({ page }) => {
    await page.goto("/productos");

    await expect(
      page.getByRole("heading", { name: "Productos" }),
    ).toBeVisible();
    await page.getByRole("button", { name: /filtros/i }).click();
    await expect(page.getByRole("dialog", { name: "Filtros" })).toBeVisible();
    await page
      .getByRole("dialog", { name: "Filtros" })
      .getByLabel("Remeras")
      .click();
    await page
      .getByRole("dialog", { name: "Filtros" })
      .getByRole("button", { name: "Cerrar filtros" })
      .click();
    await expect(page).toHaveURL(/category=remeras/);
  });
});
