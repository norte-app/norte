# NORTE — Glossary

## 1. Propósito

Este documento define los términos funcionales, técnicos y de negocio utilizados en el proyecto NORTE.

El objetivo es establecer un lenguaje común entre:

- Producto.
- Diseño.
- Frontend.
- Backend.
- DevOps.
- QA.
- Operaciones.

Los términos definidos aquí deberán utilizarse de forma consistente en el código, API, base de datos, documentación, tickets y comunicaciones técnicas.

---

# 2. Marca y producto

## NORTE

Nombre oficial de la marca y del proyecto de comercio electrónico.

NORTE comercializa ropa y accesorios de diseño propio y productos de marcas afines seleccionadas por la marca.

## Storefront

Interfaz pública de NORTE utilizada por los clientes para:

- Explorar productos.
- Consultar categorías.
- Seleccionar variantes.
- Agregar productos al carrito.
- Realizar checkout.
- Completar pagos.
- Consultar pedidos.

El storefront será desarrollado con Next.js.

## Admin Panel

Interfaz privada utilizada por el administrador de NORTE para gestionar la operación comercial.

Incluye funcionalidades relacionadas con:

- Catálogo.
- Inventario.
- Órdenes.
- Pagos.
- Envíos.
- Devoluciones.
- Quejas y solicitudes.

---

# 3. Catálogo

## Product / Producto

Representa el producto comercial que NORTE ofrece a los clientes.

Un producto puede tener múltiples variantes.

Ejemplo:

```text
Camiseta Essential
```

El producto contiene información general como:

- Nombre.
- Descripción.
- Marca.
- Categoría.
- Imágenes.
- Información comercial.

## Product Variant / Variante de producto

Representa una combinación específica de atributos de un producto que puede ser seleccionada y comprada.

Ejemplo:

```text
Camiseta Essential
├── Negro / S
├── Negro / M
├── Negro / L
└── Blanco / M
```

Cada variante puede tener información propia, especialmente:

- SKU.
- Precio cuando corresponda.
- Disponibilidad.
- Stock.
- Atributos.

## Category / Categoría

Agrupación lógica de productos.

Ejemplos:

```text
Remeras
Pantalones
Accesorios
```

## Brand / Marca

Identifica la marca asociada a un producto.

Puede representar:

- NORTE.
- Una marca curada por NORTE.

## SKU

Stock Keeping Unit.

Identificador utilizado para distinguir una variante comercial concreta.

Ejemplo:

```text
NORTE-REM-ESS-BLK-M
```

El formato definitivo será establecido posteriormente.

## Attribute / Atributo

Característica utilizada para definir variantes de productos.

Ejemplos:

- Talla.
- Color.

## Size / Talla

Atributo utilizado para representar el tamaño de una prenda o producto.

Ejemplos:

```text
XS
S
M
L
XL
```

## Color

Atributo utilizado para identificar el color de una variante.

Ejemplos:

```text
Negro
Blanco
Azul
```

---

# 4. Carrito y compra

## Cart / Carrito

Representa la selección temporal de productos y variantes que el cliente desea comprar.

Un carrito puede contener múltiples líneas.

Ejemplo:

```text
Cart
├── Camiseta / Negro / M × 1
└── Gorra / Negro / Única × 2
```

## Cart Item / Línea de carrito

Representa un producto/variante y una cantidad dentro del carrito.

Contiene conceptualmente:

- Variante.
- Cantidad.
- Precio utilizado para el cálculo cuando corresponda.

## Guest Checkout / Compra como invitado

Proceso mediante el cual un cliente puede completar una compra sin crear una cuenta.

NORTE utilizará este modelo en el MVP.

## Checkout

Proceso mediante el cual el cliente confirma los productos que desea comprar, proporciona la información necesaria y procede al pago.

El checkout conecta:

```text
Cart
 ↓
Customer Information
 ↓
Shipping Information
 ↓
Payment
 ↓
Order
```

## Customer / Cliente

Persona que realiza una compra en NORTE.

En el MVP no tendrá una cuenta permanente.

La información necesaria para la operación se conservará asociada a la orden.

## Order Contact / Datos de contacto

Información proporcionada por el cliente para permitir la comunicación relacionada con la compra.

Puede incluir:

- Nombre.
- Email.
- Teléfono.

## Shipping Address / Dirección de envío

Dirección donde debe entregarse el pedido.

Puede incluir:

- Calle.
- Número.
- Piso/departamento.
- Ciudad.
- Provincia.
- Código postal.
- Información adicional.

---

# 5. Órdenes

## Order / Orden

Registro persistente de una compra realizada en NORTE.

La orden representa la operación comercial y conserva la información necesaria para reconstruirla posteriormente.

Incluye conceptualmente:

- Cliente.
- Items.
- Cantidades.
- Precios.
- Total.
- Moneda.
- Estado.
- Pago.
- Envío.
- Fechas.

## Order Item / Línea de orden

Representa un producto/variante adquirido dentro de una orden.

Una línea de orden deberá conservar información histórica suficiente para representar la compra realizada.

Por ejemplo:

```text
Order Item
├── Product Variant
├── SKU
├── Quantity
├── Unit Price
└── Subtotal
```

El precio histórico de la línea no deberá depender del precio actual del catálogo.

## Order Number / Número de orden

Identificador público de una orden utilizado para comunicación con el cliente y administración.

Debe ser diferente del identificador técnico interno cuando sea conveniente.

Ejemplo conceptual:

```text
NRT-2026-000123
```

El formato definitivo será definido posteriormente.

## Order Status / Estado de orden

Representa el estado operativo de una orden.

Los estados definitivos serán definidos durante el diseño funcional.

Ejemplo conceptual:

```text
Pending
Confirmed
Processing
Shipped
Delivered
Cancelled
```

---

# 6. Inventario

## Inventory / Inventario

Conjunto de información que representa la disponibilidad de productos para la venta.

El inventario se gestionará a nivel de variante cuando corresponda.

## Available Stock / Stock disponible

Cantidad de unidades disponibles para ser vendidas.

## Reserved Stock / Stock reservado

Cantidad de unidades temporalmente apartadas para una operación en proceso.

La estrategia definitiva de reserva será definida durante el diseño técnico.

## Inventory Movement / Movimiento de inventario

Registro de una modificación en la cantidad de inventario.

Puede representar:

- Entrada.
- Venta.
- Ajuste.
- Devolución.
- Reserva.
- Liberación.

La necesidad de implementar un historial completo de movimientos será definida durante el diseño del modelo de inventario.

## Overselling / Sobreventa

Situación en la que el sistema permite vender más unidades de las realmente disponibles.

La arquitectura deberá evitar este escenario.

## Inventory Reservation / Reserva de inventario

Mecanismo mediante el cual una cantidad de stock queda temporalmente asociada a una operación antes de su confirmación definitiva.

Es especialmente relevante durante checkout y procesamiento de pagos.

---

# 7. Pagos

## Payment / Pago

Registro de una operación de pago asociada a una orden.

Puede contener:

- Orden.
- Proveedor.
- Identificador externo.
- Monto.
- Moneda.
- Estado.
- Fechas.

## Payment Gateway / Pasarela de pagos

Servicio externo responsable de procesar pagos electrónicos.

El proveedor definitivo todavía no ha sido seleccionado.

## Payment Provider / Proveedor de pagos

Empresa o plataforma que proporciona la infraestructura de procesamiento de pagos.

## Payment Status / Estado del pago

Representa el resultado o estado actual de una operación de pago.

Ejemplos conceptuales:

```text
Pending
Approved
Rejected
Cancelled
Refunded
```

Los estados definitivos dependerán también de la pasarela seleccionada.

## Webhook

Notificación enviada por un servicio externo hacia el backend de NORTE para informar sobre un evento.

En pagos, puede utilizarse para informar cambios en el estado de una transacción.

El backend deberá validar la autenticidad y contenido de los webhooks antes de modificar información sensible.

## Refund / Reembolso

Operación mediante la cual se devuelve al cliente, total o parcialmente, el dinero asociado a una compra.

---

# 8. Envíos

## Shipment / Envío

Representa el proceso logístico asociado a una orden.

Puede contener:

- Orden.
- Proveedor.
- Tracking.
- Estado.
- Fechas.

## Shipping Provider / Proveedor de envíos

Empresa externa responsable de transportar y entregar los pedidos.

El proveedor definitivo todavía no ha sido seleccionado.

## Tracking Number / Número de seguimiento

Identificador proporcionado por la empresa de logística para consultar el estado de un envío.

## Shipping Status / Estado del envío

Representa el estado logístico de un pedido.

Ejemplos conceptuales:

```text
Pending
Preparing
Shipped
In Transit
Delivered
Returned
```

Los estados definitivos dependerán del modelo operativo y del proveedor.

---

# 9. Devoluciones

## Return / Devolución

Proceso mediante el cual un cliente solicita devolver uno o más productos de una orden.

## Return Request / Solicitud de devolución

Registro mediante el cual se inicia una devolución.

Puede incluir:

- Orden.
- Productos.
- Motivo.
- Estado.
- Información adicional.
- Resolución.

## Return Status / Estado de devolución

Representa el estado actual de una solicitud de devolución.

Ejemplos conceptuales:

```text
Requested
Reviewing
Approved
Rejected
Received
Refunded
Closed
```

Los estados definitivos serán definidos durante el diseño funcional.

---

# 10. Atención al cliente

## Complaint / Queja

Registro de una inconformidad o problema reportado por un cliente.

Puede estar relacionado con una orden.

## Support Request / Solicitud de soporte

Solicitud realizada por un cliente que requiere atención del equipo de NORTE.

## Resolution / Resolución

Resultado o acción registrada para cerrar una queja, solicitud o devolución.

---

# 11. Administración y seguridad

## Administrator / Administrador

Usuario autorizado para acceder al panel administrativo y gestionar la operación de NORTE.

En el MVP será el único rol administrativo.

## Authentication / Autenticación

Proceso mediante el cual el sistema verifica la identidad de un usuario.

En NORTE se aplicará principalmente al acceso administrativo.

## Authorization / Autorización

Proceso mediante el cual el backend determina qué acciones puede realizar un usuario autenticado.

La autorización deberá ejecutarse en el backend.

## Admin Credentials / Credenciales administrativas

Información utilizada para autenticar al administrador.

Incluye principalmente:

- Email.
- Contraseña.

## Password Recovery / Recuperación de contraseña

Proceso que permite al administrador recuperar el acceso mediante un mecanismo seguro basado en correo electrónico.

## Token

Valor generado para representar una autorización temporal o un mecanismo seguro de acceso.

En NORTE podrá utilizarse, entre otros casos, para:

- Recuperación de contraseña.
- Consulta segura de órdenes.

Los tokens deberán tener alcance y expiración adecuados.

---

# 12. API y backend

## API

Interfaz mediante la cual diferentes aplicaciones o servicios se comunican con el backend.

En NORTE se utilizará una API HTTP basada en Django REST Framework.

## REST API

Estilo de diseño para APIs HTTP basado en recursos y operaciones estándar.

## Endpoint

Ruta específica de una API que permite realizar una operación.

Ejemplo conceptual:

```text
GET /api/v1/products
POST /api/v1/orders
GET /api/v1/orders/{id}
```

## API Version

Versión lógica de la API.

NORTE utilizará inicialmente una estrategia versionada, por ejemplo:

```text
/api/v1/
```

La estrategia definitiva se documentará en la documentación de API.

## Serializer

Componente de Django REST Framework utilizado para validar, transformar y serializar datos.

## View / API View

Componente encargado de recibir solicitudes HTTP y coordinar la respuesta de la API.

## Service / Servicio

Componente utilizado cuando una operación de negocio requiere lógica que no debería permanecer directamente dentro de una vista o modelo.

No todas las operaciones requieren una capa de servicios.

---

# 13. Base de datos

## PostgreSQL

Sistema de gestión de base de datos relacional utilizado por NORTE.

Versión de desarrollo: PostgreSQL 16 (Docker).

## Neon

Proveedor de PostgreSQL gestionado de NORTE para staging y production.

No se usa el Postgres de Railway. Local sigue en Docker.

## Entity / Entidad

Objeto conceptual persistido en la base de datos.

Ejemplos:

```text
Product
Order
Payment
Shipment
Return
```

## Primary Key

Identificador único de un registro dentro de una tabla.

## Foreign Key

Referencia entre registros de diferentes tablas.

## Constraint

Regla de integridad aplicada por la base de datos.

Ejemplos:

- UNIQUE.
- NOT NULL.
- FOREIGN KEY.
- CHECK.

## Migration / Migración

Cambio versionado de la estructura de la base de datos.

Las migraciones de Django deberán mantenerse bajo control de versiones.

---

# 14. Monorepo

## Monorepo

Repositorio único que contiene múltiples aplicaciones, paquetes y herramientas relacionadas con el mismo proyecto.

En NORTE contendrá inicialmente:

```text
apps/
├── web
└── api
```

y otros elementos compartidos.

## Workspace

Conjunto de paquetes y aplicaciones administrados dentro del monorepo.

## pnpm

Package manager utilizado para gestionar las dependencias JavaScript/TypeScript del monorepo.

## Turborepo

Sistema de build y orquestación utilizado para ejecutar y cachear tareas dentro del monorepo.

## App

Aplicación independiente dentro del monorepo.

En NORTE:

```text
apps/web
apps/api
```

## Package

Paquete reutilizable dentro del monorepo.

Podrá contener:

- Configuración.
- Utilidades.
- Componentes compartidos.
- Tipos compartidos.

Solo se crearán packages compartidos cuando exista una necesidad real.

---

# 15. Frontend

## Next.js

Framework basado en React utilizado para desarrollar el storefront y, si se decide mantener la misma aplicación, la interfaz administrativa.

## React

Biblioteca utilizada como base de la interfaz de usuario.

## TypeScript

Lenguaje utilizado para desarrollar el frontend con tipado estático.

## SSR

Server-Side Rendering.

Técnica mediante la cual una página puede renderizarse en el servidor antes de enviarse al cliente.

## SSG

Static Site Generation.

Generación de páginas estáticas durante el proceso de build.

La estrategia de renderizado será definida según las necesidades de cada página.

---

# 16. DevOps

## CI

Continuous Integration.

Proceso automatizado que valida cambios introducidos al repositorio.

Puede incluir:

```text
Install
 ↓
Lint
 ↓
Test
 ↓
Typecheck
 ↓
Build
```

## CD

Continuous Delivery o Continuous Deployment, según la estrategia adoptada.

Se utilizará para automatizar la entrega o despliegue del sistema.

## Pipeline

Conjunto ordenado de tareas automatizadas ejecutadas por CI/CD.

## Environment / Ambiente

Configuración aislada del sistema.

NORTE contemplará inicialmente:

```text
Development
Staging
Production
```

## Development

Ambiente utilizado por los desarrolladores durante la implementación.

## Staging

Ambiente utilizado para validar cambios antes de producción.

## Production

Ambiente donde se ejecuta la versión utilizada por clientes reales.

## Secret

Información sensible que no debe almacenarse directamente en el código fuente.

Ejemplos:

- Passwords.
- API keys.
- Tokens.
- Secret keys.
- Credentials.

## Docker

Tecnología utilizada para empaquetar y ejecutar servicios en contenedores.

## Container

Instancia aislada de una aplicación o servicio ejecutada mediante Docker.

## Docker Compose

Herramienta utilizada para definir y ejecutar múltiples servicios relacionados.

---

# 17. Observabilidad y operaciones

## Logging

Registro de eventos generados por las aplicaciones y servicios.

## Monitoring

Proceso de supervisar el estado y comportamiento de los sistemas.

## Health Check

Endpoint o mecanismo utilizado para determinar si un servicio está funcionando correctamente.

## Incident

Evento que provoca o puede provocar una degradación o interrupción del servicio.

## Runbook

Documento operativo que describe procedimientos para ejecutar tareas o resolver problemas conocidos.

## Rollback

Proceso mediante el cual una versión desplegada se revierte a una versión anterior estable.

---

# 18. Ambientes y despliegue

## Deployment

Proceso mediante el cual una versión del software se instala y pone en ejecución en un ambiente.

## Release

Versión identificable del software preparada para ser distribuida o desplegada.

## Artifact

Resultado generado por un proceso de build y utilizado posteriormente para despliegue.

Ejemplos:

- Build de Next.js.
- Imagen Docker.

## Container Registry

Servicio utilizado para almacenar y distribuir imágenes Docker.

El proveedor será definido posteriormente.

---

# 19. Convenciones de lenguaje

Para evitar ambigüedades:

| Concepto                | Término preferido |
| ----------------------- | ----------------- |
| Producto comercial      | Product           |
| Variante                | Product Variant   |
| Categoría               | Category          |
| Marca                   | Brand             |
| Carrito                 | Cart              |
| Línea de carrito        | Cart Item         |
| Orden                   | Order             |
| Línea de orden          | Order Item        |
| Pago                    | Payment           |
| Envío                   | Shipment          |
| Proveedor de envío      | Shipping Provider |
| Devolución              | Return            |
| Solicitud de devolución | Return Request    |
| Queja                   | Complaint         |
| Administrador           | Administrator     |
| Cliente sin cuenta      | Guest Customer    |
| Inventario              | Inventory         |
| Stock disponible        | Available Stock   |
| Stock reservado         | Reserved Stock    |
| Pasarela de pago        | Payment Gateway   |

Estas convenciones deberán utilizarse como referencia para nombres de entidades, endpoints, documentación y conceptos de negocio.

---

# 20. Regla del glosario

Cuando aparezca un nuevo término de negocio o técnico que pueda generar ambigüedad entre los miembros del equipo, deberá evaluarse su incorporación a este documento.

El glosario debe evolucionar junto con el dominio de NORTE y mantenerse sincronizado con la arquitectura y el modelo de datos.
