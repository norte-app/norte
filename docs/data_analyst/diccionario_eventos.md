# Diccionario de Eventos - NORTE (Data Analyst)

**Herramienta Analítica Base:** Google Analytics 4 (GA4)

| Evento | Descripción | Disparador | Propiedades (DataLayer) | Tipo de Valor |
| :--- | :--- | :--- | :--- | :--- |
| `view_item_list` | Carga inicial del catálogo o clic en un filtro. | Carga del grid de productos. | `item_list_name`, `items` | string, array |
| `view_item` | Carga de la Página de Detalle de Producto (PDP). | Clic en la tarjeta de producto. | `item_id`, `item_name`, `price`, `item_category` | string, string, number, string |
| `add_to_cart` | Clic en el botón 'Agregar al carrito'. | Clic botón agregar. | `item_id`, `item_name`, `price`, `quantity` | string, string, number, integer |
| `remove_from_cart` | Clic en 'Quitar' o reducción a 0 en drawer. | Clic botón quitar o restar. | `item_id`, `item_name`, `quantity` | string, string, integer |
| `view_cart` | Apertura del drawer lateral del carrito. | Clic en botón "Carrito". | `value`, `items` | number, array |
| `begin_checkout` | Inicio del flujo de pago. | Clic en checkout. | `value`, `items` | number, array |
| `purchase` | Compra completada exitosamente. | Carga de página Thank You. | `transaction_id`, `value`, `currency`, `items` | string, number, string, array |

**Nota para DevOps/Frontend:**
Asegurar que el array `items` envíe siempre los objetos con el formato estándar de GA4. Ejemplo de un ítem: `{ item_id: "1", item_name: "Remera Oversize", price: 1290, quantity: 1, item_category: "Remeras" }`. El evento `purchase` es crítico para alimentar los KPIs de Ingresos y Tasa de Conversión del Dashboard.
