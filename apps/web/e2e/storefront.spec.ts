import { expect, test } from "@playwright/test";

test.describe("storefront", () => {
  test("home shows hero, rails and the four categories", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /diseño con actitud/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Novedades" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Destacados" }),
    ).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Principal" }),
    ).toContainText("REMERAS");
    await expect(
      page.getByRole("heading", { name: "Categorías" }),
    ).toBeVisible();
    await expect(page.getByText("Remeras", { exact: true })).toBeVisible();
    await expect(page.getByText("Buzos", { exact: true })).toBeVisible();
    await expect(page.getByText("Pantalones", { exact: true })).toBeVisible();
    await expect(page.getByText("Accesorios", { exact: true })).toBeVisible();
  });

  test("catalog can filter by category", async ({ page }) => {
    await page.goto("/productos");
    await expect(
      page.getByRole("heading", { name: "Productos" }),
    ).toBeVisible();

    await page.locator("aside").getByLabel("Remeras").click();
    await expect(page).toHaveURL(/category=remeras/);
    await expect(page.getByText(/resultados/i)).toBeVisible();
  });

  test("product can be added, updated and purchased as guest", async ({
    page,
  }) => {
    await page.goto("/productos/remera-oversize-cardal");
    await expect(
      page.getByRole("heading", { name: /remera oversize cardal/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Negro" }).click();
    await expect(
      page.getByRole("group", { name: /color:\s*negro/i }),
    ).toBeVisible();
    await page.getByRole("button", { name: "M", exact: true }).click();
    await expect(
      page.getByRole("group", { name: /talle:\s*m/i }),
    ).toBeVisible();
    await page.getByRole("button", { name: /agregar al carrito/i }).click();
    await expect(page.getByText("Agregado al carrito")).toBeVisible();

    await page.goto("/carrito");
    await expect(page.getByText("Remera Oversize Cardal")).toBeVisible();
    await page.getByRole("button", { name: "Agregar uno" }).click();
    await expect(page.getByText("Subtotal")).toBeVisible();

    await page.getByRole("link", { name: /finalizar compra/i }).click();
    await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();

    await page.getByLabel("Nombre").fill("Ana");
    await page.getByLabel("Apellido").fill("Pérez");
    await page.getByLabel("Email").fill("ana@norte.test");
    await page.getByLabel("Teléfono").fill("1155551234");
    await page.getByLabel("Dirección").fill("Defensa 123");
    await page.getByLabel("Código postal").fill("1065");
    await page.getByLabel(/tarjeta de crédito/i).check();
    await page.getByRole("button", { name: /confirmar pedido/i }).click();

    await expect(
      page.getByRole("heading", { name: /gracias, ana/i }),
    ).toBeVisible();
    await expect(page.getByText(/recibimos tu pedido/i)).toBeVisible();
  });

  test("sobre lists the current team in alphabetical order", async ({
    page,
  }) => {
    await page.goto("/sobre");

    const names = page.locator("article li p.font-semibold");
    await expect(names).toHaveText([
      /Agus/,
      /Daniel/,
      /Joaquín/,
      /Juan David/,
      /Juan Pablo/,
      /Pedro/,
      /Rocío/,
    ]);
    await expect(page.getByText("Emiliano")).toHaveCount(0);
    await expect(page.getByText("Juan Manuel")).toHaveCount(0);
  });
});
