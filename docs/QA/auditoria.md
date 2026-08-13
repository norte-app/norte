# Auditoría QA — NORTE Legacy

**Fecha:** 08/08/2026  
**Rol:** QA Tester  
**Tipo:** Testing manual exploratorio + revisión estática  
**Entorno manual:** Google Chrome / macOS / Live Server  
**Archivo:** `norte-sitio-legacy.html`

---

## Alcance

- Catálogo
- Filtros
- Carrito
- Incremento / decremento de cantidad
- Eliminación de productos
- Cálculo de subtotal
- Contador del carrito
- Persistencia
- Finalización por WhatsApp
- Responsive
- Navegación por teclado
- Casos límite

---

## Resultados de pruebas exploratorias

| ID | Prueba | Resultado | Observación |
|---|---|---|---|
| EXP-01 | Agregar producto al carrito | PASS | Producto, contador y subtotal correctos |
| EXP-02 | Agregar múltiples unidades | PASS | Cantidad y subtotal se actualizan |
| EXP-03 | Reducir cantidad hasta cero | PASS | Producto eliminado correctamente |
| EXP-04 | Eliminar producto mediante "Quitar" | PASS | Recalcula el total |
| EXP-05 | Filtros por categoría | PASS | Muestra los productos esperados |
| EXP-06 | Finalizar compra mediante WhatsApp | PASS | Mensaje generado correctamente |
| EXP-07 | Recargar página con carrito cargado | FAIL | El carrito se pierde |
| EXP-08 | Cantidad extrema: 85 unidades | FAIL | No existe límite ni validación de stock |
| EXP-09 | Responsive / viewport reducido | PASS | Funciones principales utilizables |
| EXP-10 | Cerrar carrito mediante Escape | FAIL | `Esc` no cierra el drawer |
| EXP-11 | Cambiar filtros manteniendo carrito | PASS | Carrito conserva productos |
| EXP-12 | Carrito con múltiples productos | PASS | Scroll y total funcionan |

---

## Resultado del flujo principal

**Catálogo → filtro → agregar → carrito → WhatsApp: PASS**

Se verificó que la aplicación genera un mensaje con:
- producto;
- cantidad;
- precio unitario;
- total;
- consulta para coordinar pago y envío.

---

## Bugs vinculados

Ver `reporte-bugs-legacy.md`.

- NORTE-QA-001 — Pérdida del carrito al recargar.
- NORTE-QA-002 — Cantidades sin validación de stock.
- NORTE-QA-003 — Drawer no cierra con Escape.
- NORTE-QA-004 — Controles de drawer cerrado potencialmente enfocables.
- NORTE-QA-005 — Ausencia de focus trap en drawer abierto.
- NORTE-QA-006 — Checkout deshabilitado sin semántica accesible.

---

## Estado de auditoría

**COMPLETADA — lista para revisión del equipo.**
