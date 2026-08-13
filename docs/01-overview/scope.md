# NORTE — Project Scope

## 1. Propósito

Este documento define el alcance funcional y técnico inicial del proyecto NORTE.

Su objetivo es establecer claramente:

- Qué funcionalidades forman parte del MVP.
- Qué funcionalidades quedan fuera del MVP.
- Qué capacidades se consideran futuras.
- Qué límites tiene el sistema.
- Qué dependencias externas existen.
- Qué criterios determinan si una funcionalidad pertenece al alcance actual.

El alcance podrá evolucionar mediante una decisión explícita del equipo y deberá mantenerse alineado con la documentación del proyecto.

---

# 2. Alcance general

NORTE será una plataforma de comercio electrónico orientada exclusivamente al mercado argentino.

El sistema estará compuesto por:

```text
NORTE
│
├── Storefront
│   └── Experiencia de compra del cliente
│
├── Admin Panel
│   └── Gestión operativa
│
└── Backend API
    └── Lógica de negocio e integraciones
```

El MVP cubrirá el ciclo principal de comercio electrónico:

```text
Catálogo
   ↓
Producto
   ↓
Carrito
   ↓
Checkout
   ↓
Pago
   ↓
Orden
   ↓
Inventario
   ↓
Envío
   ↓
Entrega
```

También incluirá la gestión posterior de:

```text
Orden
 ├── Devolución
 └── Queja / Solicitud
```

---

# 3. Alcance geográfico

## Incluido

- Argentina.
- Operaciones comerciales en pesos argentinos (ARS).
- Direcciones de envío dentro de Argentina.
- Proveedores de pago y logística compatibles con el mercado argentino.

## Excluido inicialmente

- Ventas internacionales.
- Monedas extranjeras.
- Gestión de múltiples países.
- Multi-moneda.
- Multi-idioma.

La arquitectura deberá evitar bloquear una futura expansión internacional, pero dicha expansión no forma parte del MVP.

---

# 4. Storefront

El storefront será desarrollado con Next.js y será la interfaz pública utilizada por los clientes.

## 4.1. Incluido en el MVP

### Página principal

- Presentación de NORTE.
- Acceso al catálogo.
- Destacados o productos seleccionados.
- Navegación principal.

### Catálogo

- Listado de productos.
- Categorías.
- Filtrado cuando corresponda.
- Consulta de disponibilidad.

### Detalle de producto

- Nombre.
- Descripción.
- Precio.
- Imágenes.
- Categoría.
- Marca.
- Variantes.
- Tallas.
- Colores.
- Disponibilidad.
- Selección de variante.

### Carrito

El cliente podrá:

- Agregar productos.
- Seleccionar variantes.
- Modificar cantidades.
- Eliminar productos.
- Consultar subtotal.
- Continuar al checkout.

### Checkout

El cliente podrá realizar una compra sin crear una cuenta.

El checkout deberá recopilar la información necesaria para:

- Identificar al comprador.
- Contactarlo.
- Preparar el envío.
- Procesar el pago.
- Registrar la orden.

### Pago

El cliente será redirigido o integrado con la pasarela seleccionada para completar el pago.

### Confirmación

Después del proceso de pago, el cliente deberá recibir información sobre el resultado de su compra.

---

# 5. Compra como invitado

La creación de una cuenta de cliente no forma parte del MVP.

El cliente podrá comprar proporcionando la información necesaria durante el checkout.

No se incluirá inicialmente:

- Registro de clientes.
- Login de clientes.
- Contraseña de clientes.
- Perfil de cliente.
- Recuperación de contraseña de cliente.
- Historial de compras asociado a una cuenta.

La información necesaria para la operación se conservará asociada a la orden.

---

# 6. Consulta posterior de pedidos

Aunque no existirán cuentas de clientes, el cliente deberá poder consultar su pedido posteriormente.

Se utilizará un mecanismo de acceso mediante enlace o token seguro enviado al correo electrónico proporcionado durante la compra.

Conceptualmente:

```text
Compra
   ↓
Orden creada
   ↓
Email de confirmación
   ↓
Enlace seguro
   ↓
Consulta de pedido
```

La consulta podrá mostrar información como:

- Número de orden.
- Estado.
- Productos.
- Total.
- Estado del pago.
- Estado del envío.
- Número de seguimiento cuando exista.

El mecanismo exacto de generación, expiración y validación del token será definido durante el diseño técnico y de seguridad.

---

# 7. Panel administrativo

El panel administrativo será una interfaz privada para gestionar la operación de NORTE.

Inicialmente existirá un único rol:

```text
Administrador
```

## 7.1. Autenticación

El administrador tendrá:

- Login mediante email y contraseña.
- Recuperación de contraseña mediante correo electrónico.

El acceso administrativo deberá estar protegido por el backend.

---

# 8. Gestión de catálogo

El administrador podrá:

### Productos

- Crear productos.
- Consultar productos.
- Editar productos.
- Desactivar productos.
- Gestionar precios.
- Gestionar descripciones.
- Gestionar imágenes.
- Gestionar disponibilidad.

### Categorías

- Crear categorías.
- Editar categorías.
- Desactivar categorías.
- Consultar categorías.

### Marcas

- Crear marcas.
- Editar marcas.
- Desactivar marcas.
- Consultar marcas.

### Variantes

Los productos podrán tener múltiples variantes.

El administrador podrá gestionar:

- Tallas.
- Colores.
- SKU.
- Disponibilidad.
- Información específica de la variante.

---

# 9. Gestión de inventario

El MVP incluirá gestión de inventario.

El inventario deberá contemplar como mínimo:

- Stock disponible.
- Actualización de stock.
- Descuento de stock por ventas.
- Liberación de stock cuando corresponda.
- Prevención de sobreventa.

La estrategia de reserva de inventario deberá considerar escenarios concurrentes.

Ejemplo:

```text
Stock disponible: 1

Cliente A ──┐
            ├── Intentan comprar simultáneamente
Cliente B ──┘

Sistema
   ↓
Debe garantizar que solamente una operación
pueda confirmar correctamente la unidad disponible.
```

La implementación concreta se definirá durante el diseño técnico.

---

# 10. Gestión de órdenes

Cada compra confirmada deberá generar una orden.

El administrador podrá:

- Listar órdenes.
- Buscar órdenes.
- Filtrar órdenes.
- Consultar detalle.
- Consultar información del cliente.
- Consultar productos.
- Consultar variantes.
- Consultar cantidades.
- Consultar totales.
- Consultar estado de pago.
- Consultar estado de envío.
- Actualizar estados operativos cuando corresponda.

Las órdenes deberán conservar una representación histórica de la compra.

---

# 11. Gestión de pagos

El MVP incluirá integración con una pasarela de pagos.

El sistema deberá permitir:

- Iniciar pagos.
- Asociar pagos con órdenes.
- Registrar estados.
- Confirmar pagos.
- Gestionar pagos fallidos.
- Procesar reembolsos cuando corresponda.

La confirmación definitiva del pago deberá validarse mediante los mecanismos seguros proporcionados por la pasarela, incluyendo webhooks cuando el proveedor los utilice.

La pasarela específica será seleccionada posteriormente.

---

# 12. Gestión de envíos

El MVP incluirá gestión de envíos mediante una empresa externa.

El sistema deberá permitir:

- Asociar un envío a una orden.
- Registrar proveedor.
- Registrar número de seguimiento.
- Registrar estado.
- Registrar fecha de despacho.
- Registrar información de entrega.

La integración podrá ser:

```text
Django
   │
   ▼
API del proveedor
```

o mediante gestión administrativa si el proveedor no dispone de una integración adecuada.

El proveedor definitivo aún está pendiente de selección.

---

# 13. Notificaciones

El MVP incluirá notificaciones por correo electrónico.

Como mínimo:

### Confirmación de compra

Se enviará un correo cuando la compra haya sido correctamente registrada y confirmada según el flujo de pago.

El correo podrá contener:

- Número de orden.
- Productos.
- Total.
- Estado.
- Información relevante de entrega.
- Enlace seguro para consultar el pedido.

### Actualización de envío

Cuando corresponda, el cliente podrá recibir información sobre:

- Pedido despachado.
- Empresa de envío.
- Número de seguimiento.
- Estado de entrega.

### Recuperación de contraseña administrativa

El sistema deberá enviar los correos necesarios para permitir la recuperación segura de la cuenta administrativa.

El proveedor de correo será definido posteriormente.

---

# 14. Gestión de devoluciones

El MVP incluirá gestión administrativa de devoluciones.

El administrador podrá:

- Consultar solicitudes.
- Identificar la orden.
- Identificar los productos afectados.
- Consultar el motivo.
- Cambiar el estado.
- Registrar una resolución.
- Gestionar información de reembolso cuando corresponda.

El flujo exacto de solicitud de devolución por parte del cliente será definido durante el diseño funcional.

---

# 15. Gestión de quejas y solicitudes

El MVP incluirá un módulo para gestionar quejas y solicitudes de clientes.

El administrador podrá:

- Consultar solicitudes.
- Asociarlas a órdenes.
- Revisar información.
- Cambiar estados.
- Registrar respuestas.
- Registrar resoluciones.

El canal exacto de creación de estas solicitudes será definido posteriormente.

---

# 16. Backend API

El backend será desarrollado con:

- Python.
- Django.
- Django REST Framework.

El backend será responsable de:

- Exponer APIs.
- Aplicar reglas de negocio.
- Validar datos.
- Gestionar autenticación administrativa.
- Gestionar autorización.
- Gestionar catálogo.
- Gestionar inventario.
- Gestionar órdenes.
- Gestionar pagos.
- Gestionar envíos.
- Gestionar devoluciones.
- Gestionar quejas.
- Gestionar notificaciones.
- Integrarse con servicios externos.
- Persistir información en PostgreSQL.

---

# 17. Base de datos

PostgreSQL 16 será la base de datos principal. Staging y production usan Neon.

El MVP deberá contemplar persistencia para los principales dominios:

```text
Catálogo
   ↓
Productos
   ↓
Variantes
   ↓
Inventario

Clientes / información de checkout
   ↓
Órdenes
   ├── Pagos
   ├── Envíos
   ├── Devoluciones
   └── Quejas
```

El modelo definitivo será documentado en:

```text
docs/06-database/schema.md
```

---

# 18. Integraciones externas

El MVP dependerá de servicios externos para algunas capacidades.

## Incluidas conceptualmente

- Pasarela de pagos.
- Proveedor de envíos.
- Servicio de almacenamiento de imágenes.
- Servicio de correo electrónico.

## Pendientes de selección

- Proveedor de pagos.
- Proveedor de logística.
- Proveedor de almacenamiento.
- Proveedor de correo.

La selección de cada proveedor deberá considerar:

- Compatibilidad con Argentina.
- API disponible.
- Seguridad.
- Costos.
- Confiabilidad.
- Documentación.
- Facilidad de integración.
- Capacidad de crecimiento.

---

# 19. Monorepo

El proyecto utilizará un monorepo.

La estructura prevista incluirá:

```text
apps/
├── web/
└── api/

packages/
└── ...
```

### Frontend

```text
apps/web
```

Será desarrollado con:

- Next.js.
- TypeScript.

### Backend

```text
apps/api
```

Será desarrollado con:

- Django.
- Django REST Framework.

### Orquestación

El monorepo utilizará:

- pnpm.
- Turborepo.

---

# 20. DevOps dentro del alcance

El MVP técnico incluirá la preparación de una base DevOps que permita desarrollar y desplegar el sistema de forma reproducible.

Se contempla:

- Configuración del monorepo.
- Gestión de dependencias.
- Dockerización.
- Variables de entorno.
- Ambientes separados.
- CI.
- Validaciones automáticas.
- Build.
- Preparación de deployment.
- Gestión de secretos.
- Logs básicos.
- Documentación de operación.
- Procedimiento de rollback.

La infraestructura específica de producción será definida posteriormente.

---

# 21. Fuera del alcance del MVP

Las siguientes capacidades no forman parte del MVP inicial:

## 21.1. Comercio internacional

- Venta fuera de Argentina.
- Multi-moneda.
- Multi-país.
- Multi-idioma.

## 21.2. Cuentas de clientes

- Registro de clientes.
- Login de clientes.
- Perfiles.
- Contraseñas de clientes.
- Historial asociado a cuenta.

## 21.3. Marketplace

NORTE no funcionará inicialmente como marketplace para vendedores externos.

La plataforma estará orientada a la operación comercial de NORTE y a la curaduría de marcas definida por la empresa.

## 21.4. Múltiples roles administrativos

No se implementará inicialmente un sistema de múltiples roles administrativos.

Existirá únicamente:

```text
Administrador
```

La arquitectura podrá evolucionar posteriormente si las necesidades del negocio cambian.

## 21.5. Programa de fidelización

No se contempla inicialmente:

- Puntos.
- Recompensas.
- Niveles.
- Membresías.

## 21.6. Sistema avanzado de promociones

No se considera inicialmente un motor complejo de promociones, reglas o campañas.

Cualquier funcionalidad promocional que se necesite para el MVP deberá definirse explícitamente.

## 21.7. Analítica avanzada

No forma parte del alcance inicial:

- BI avanzado.
- Segmentación avanzada.
- Machine Learning.
- Recomendaciones inteligentes.
- Predicción de demanda.

Podrán incorporarse posteriormente.

---

# 22. Funcionalidades futuras

Las siguientes capacidades podrán evaluarse después del MVP:

### Clientes

- Cuentas de usuario.
- Historial de pedidos.
- Direcciones guardadas.
- Favoritos.
- Wishlist.

### Marketing

- Cupones.
- Promociones.
- Descuentos.
- Campañas.
- Newsletter.
- Recuperación de carrito abandonado.

### Personalización

- Recomendaciones.
- Productos relacionados.
- Personalización de contenido.

### Analítica

- Dashboard comercial avanzado.
- Métricas de conversión.
- Análisis de ventas.
- Análisis de inventario.
- Reportes avanzados.

### Operaciones

- Automatización avanzada de envíos.
- Integraciones adicionales con proveedores.
- Gestión avanzada de inventario.
- Historial detallado de movimientos de inventario.

### Escalabilidad comercial

- Expansión internacional.
- Multi-moneda.
- Multi-país.
- Marketplace.

---

# 23. Dependencias y restricciones

El cumplimiento completo del MVP depende de la selección y disponibilidad de servicios externos.

Las principales dependencias son:

```text
NORTE
 │
 ├── Pasarela de pagos
 │
 ├── Proveedor de envíos
 │
 ├── Servicio de correo
 │
 └── Almacenamiento de imágenes
```

La indisponibilidad de alguno de estos servicios puede afectar funcionalidades específicas del sistema.

La arquitectura deberá aislar estas integraciones para minimizar el acoplamiento con proveedores concretos.

---

# 24. Criterios para controlar cambios de alcance

Una funcionalidad nueva deberá evaluarse antes de incorporarse al MVP.

Se deberá analizar:

1. Valor para el negocio.
2. Impacto en el cliente.
3. Complejidad técnica.
4. Dependencias.
5. Impacto en seguridad.
6. Impacto en infraestructura.
7. Impacto en calendario.
8. Riesgo de introducir la funcionalidad.

Una funcionalidad no deberá incorporarse únicamente porque sea técnicamente sencilla.

---

# 25. Definición de MVP

El MVP de NORTE se considera completo cuando el sistema permite ejecutar de forma funcional y controlada el ciclo:

```text
Cliente
   ↓
Catálogo
   ↓
Producto
   ↓
Variante
   ↓
Carrito
   ↓
Checkout
   ↓
Pago
   ↓
Orden
   ↓
Inventario
   ↓
Envío
   ↓
Entrega
```

y permite al administrador gestionar:

```text
Catálogo
Inventario
Órdenes
Pagos
Envíos
Devoluciones
Quejas
```

Además, deberá existir una base técnica que permita:

```text
Desarrollo reproducible
        ↓
CI
        ↓
Build
        ↓
Deployment
        ↓
Operación
        ↓
Rollback
```

---

# 26. Principio de control del alcance

> El objetivo del MVP no es construir todas las funcionalidades posibles de un e-commerce, sino construir el conjunto mínimo de capacidades necesarias para que NORTE pueda operar su canal digital de ventas de forma real, segura y sostenible.

Cualquier funcionalidad adicional deberá justificar su incorporación según el valor que aporte al negocio y al usuario.
