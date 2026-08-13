# NORTE — Reporte de Bugs del Sitio Legacy

**Proyecto:** NORTE — Relanzamiento E-Commerce  
**Rol:** QA Tester  
**Entregable:** Issue #18 — Reporte de bugs del sitio legacy  
**Fecha:** 08/08/2026  
**Entorno de prueba manual:** Google Chrome / Live Server / macOS  
**Sistema:** `norte-sitio-legacy.html`

---

## Resumen ejecutivo

Se realizó una auditoría funcional y exploratoria del sitio legacy de NORTE sobre los flujos de catálogo, filtros, carrito, cantidades y finalización de compra mediante WhatsApp.

Se ejecutaron pruebas de camino feliz, casos límite y revisión de interacción por teclado. Se detectaron defectos relacionados con persistencia de sesión, control de cantidades y accesibilidad/usabilidad del drawer del carrito.

### Resultado general

- Pruebas exploratorias ejecutadas: 12+
- Bugs reportados: 6
- Hallazgos adicionales: 2
- Flujo principal de compra: funcional
- Riesgo principal: pérdida del carrito y ausencia de validaciones de stock/cantidad

---

# BUGS

## NORTE-QA-001 — El carrito pierde todos los productos al recargar la página

**Tipo:** Funcional / Persistencia  
**Severidad:** Alta  
**Prioridad:** Alta  
**Estado:** Open  
**Método de detección:** Prueba manual reproducida

### Precondición
Tener al menos un producto agregado al carrito.

### Pasos para reproducir
1. Ingresar al sitio legacy de NORTE.
2. Agregar uno o más productos al carrito.
3. Verificar que el contador y subtotal sean correctos.
4. Recargar la página con `Cmd + R` / Refresh.

### Resultado actual
El carrito vuelve a estado vacío, el contador retorna a `0` y el subtotal vuelve a `$0`.

### Resultado esperado
El contenido del carrito debería conservarse durante la sesión aunque el usuario recargue accidentalmente la página.

### Impacto
El usuario pierde toda su selección y debe reconstruir la compra, aumentando la fricción y el riesgo de abandono.

---

## NORTE-QA-002 — No existe validación de cantidad máxima o stock disponible

**Tipo:** Lógica de negocio / Validación  
**Severidad:** Alta  
**Prioridad:** Alta  
**Estado:** Open  
**Método de detección:** Prueba manual reproducida

### Precondición
Tener un producto agregado al carrito.

### Pasos para reproducir
1. Agregar un producto al carrito.
2. Presionar repetidamente el botón `+`.
3. Incrementar la cantidad hasta un valor anormalmente alto.
4. Observar el comportamiento del sistema.

### Resultado actual
Fue posible agregar **85 unidades del mismo producto** sin advertencia, límite ni validación de disponibilidad. El sistema continuó calculando el subtotal.

### Resultado esperado
El sistema debería validar la cantidad solicitada contra el stock disponible o, al menos, establecer un límite de compra definido por negocio.

### Impacto
Puede generarse una intención de compra por cantidades superiores al inventario disponible, provocando pedidos imposibles de cumplir.

### Nota
El valor máximo permitido debe confirmarse con negocio/Backend. El defecto reportado es la ausencia total de validación.

---

## NORTE-QA-003 — El drawer del carrito no se cierra con la tecla Escape

**Tipo:** Usabilidad / Accesibilidad  
**Severidad:** Media  
**Prioridad:** Media  
**Estado:** Open  
**Método de detección:** Prueba manual reproducida

### Precondición
Tener abierto el carrito.

### Pasos para reproducir
1. Ingresar al sitio.
2. Abrir el carrito.
3. Presionar la tecla `Esc`.

### Resultado actual
El carrito permanece abierto.

### Resultado esperado
El drawer/modal debería cerrarse mediante `Escape`, además del botón visual de cierre y el overlay.

### Impacto
Dificulta la navegación mediante teclado y rompe un patrón estándar de interacción para overlays/modales.

---

## NORTE-QA-004 — Los controles del carrito cerrado pueden permanecer dentro del orden de foco

**Tipo:** Accesibilidad / Navegación por teclado  
**Severidad:** Media  
**Prioridad:** Media  
**Estado:** Open  
**Método de detección:** Inspección estática del código

### Condición técnica observada
Cuando el carrito se cierra, el drawer se desplaza fuera de pantalla mediante `transform: translateX(100%)`, pero no se elimina del árbol interactivo ni se marca como `hidden`, `inert` o equivalente.

### Resultado actual
Los controles internos del drawer continúan siendo elementos potencialmente enfocables aunque visualmente el carrito esté fuera de pantalla.

### Resultado esperado
Cuando el drawer está cerrado, sus controles no deberían poder recibir foco de teclado.

### Impacto
Un usuario que navega con `Tab` puede alcanzar controles que no están visibles, generando pérdida de contexto y navegación confusa.

---

## NORTE-QA-005 — El foco del teclado no queda contenido dentro del carrito cuando está abierto

**Tipo:** Accesibilidad / Modal  
**Severidad:** Media  
**Prioridad:** Media  
**Estado:** Open  
**Método de detección:** Inspección estática del código

### Condición técnica observada
La función que abre el carrito únicamente agrega clases visuales al overlay y al drawer. No se implementa:
- traslado inicial del foco al drawer;
- focus trap;
- atributo `aria-modal`;
- semántica de diálogo;
- restauración del foco al cerrar.

### Resultado actual
El drawer se comporta visualmente como modal, pero no administra el foco como tal.

### Resultado esperado
Al abrir el carrito, el foco debería trasladarse al drawer y permanecer dentro de sus controles hasta que se cierre. Luego debería regresar al elemento que lo abrió.

### Impacto
Usuarios de teclado o tecnologías asistivas pueden navegar accidentalmente hacia contenido situado detrás del overlay.

---

## NORTE-QA-006 — El checkout visualmente deshabilitado no implementa un estado deshabilitado accesible

**Tipo:** Accesibilidad / Estado de componente  
**Severidad:** Baja  
**Prioridad:** Media  
**Estado:** Open  
**Método de detección:** Inspección estática del código

### Precondición
Carrito vacío.

### Condición técnica observada
El botón "Finalizar por WhatsApp" es un enlace (`<a>`) que:
- mantiene `href="#"`;
- recibe una clase visual `disabled`;
- utiliza `pointer-events: none`;
- no utiliza `aria-disabled="true"`;
- no se retira del orden de tabulación.

### Resultado actual
El elemento parece deshabilitado para el mouse, pero el estado no está correctamente expresado para navegación mediante teclado o tecnologías asistivas.

### Resultado esperado
Un checkout no disponible debería ser realmente no interactivo y comunicar su estado mediante semántica accesible.

### Impacto
Comportamiento inconsistente según el método de interacción y posible confusión para usuarios de teclado/lector de pantalla.

---

# Hallazgos / fricciones no clasificados como bug

## OBS-001 — El costo de envío no se muestra dentro del carrito

El carrito muestra únicamente un **subtotal**. La coordinación del pago y del envío se realiza posteriormente mediante WhatsApp.

**Clasificación:** Comportamiento conocido del sistema legacy / fricción de negocio.  
**No se clasifica como bug** porque el flujo actual está diseñado explícitamente para finalizar la coordinación mediante WhatsApp.

---

## OBS-002 — El checkout depende de una interacción externa por WhatsApp

La compra no se confirma ni se paga dentro del sitio. El usuario es redirigido a WhatsApp con un mensaje prearmado.

**Clasificación:** Limitación conocida del legacy / requisito de mejora del relanzamiento.

---

# Evidencias recomendadas

Si se desean adjuntar capturas al Pull Request:

- `QA-001-carrito-antes-recarga.png`
- `QA-001-carrito-despues-recarga.png`
- `QA-002-cantidad-85.png`
- `QA-003-drawer-escape.png`

Las evidencias de accesibilidad de QA-004, QA-005 y QA-006 pueden acompañarse con referencia al código fuente o pruebas de teclado.

---

# Conclusión

El flujo principal del e-commerce legacy permite navegar productos, filtrar categorías, administrar productos dentro del carrito y generar correctamente el mensaje de compra para WhatsApp.

Sin embargo, existen riesgos de calidad relevantes en persistencia del carrito, validación de cantidades y accesibilidad del drawer. Estos hallazgos deben considerarse como casos de regresión para el nuevo sistema NORTE.
