# NORTE — Data Flow

## 1. Propósito

Este documento describe los principales flujos de datos de la plataforma NORTE.

Su objetivo es mostrar cómo la información se mueve entre:

- Cliente.
- Storefront.
- Admin Panel.
- Django API.
- Servicios de dominio.
- PostgreSQL.
- Cloudinary.
- Proveedores externos.

Los flujos descritos aquí representan el comportamiento esperado del MVP y servirán como referencia para el diseño de API, dominio, base de datos, pruebas y DevOps.

---

# 2. Convenciones

En los diagramas:

```text
→   Solicitud o transferencia de datos
←   Respuesta o evento
↓   Flujo posterior
```

Los proveedores externos se representan de forma abstracta cuando todavía no han sido seleccionados.

---

# 3. Flujo general de compra

El flujo principal de NORTE será:

```text
Cliente
   ↓
Storefront
   ↓
Catálogo
   ↓
Producto
   ↓
Variante
   ↓
Carrito local
   ↓
Checkout
   ↓
Django API
   ↓
Validación
   ↓
Crear Order
   ↓
Payment
   ↓
Payment Provider
   ↓
Webhook
   ↓
Django
   ↓
Transacción de inventario
   ↓
Confirmar Order
   ↓
Crear/actualizar Shipment
   ↓
Notificación
   ↓
Cliente
```

---

# 4. Consulta del catálogo

## 4.1. Flujo

```text
Cliente
   │
   │ GET /api/v1/products
   ▼
Next.js
   │
   │ HTTP
   ▼
Django API
   │
   ▼
Catalog Service / Query
   │
   ▼
PostgreSQL
   │
   ▼
Django
   │
   ▼
Next.js
   │
   ▼
Cliente
```

## 4.2. Consideraciones

El catálogo deberá devolver únicamente información que pueda exponerse públicamente.

No deberán exponerse:

- Datos administrativos.
- Costos internos.
- Información sensible de inventario.
- Credenciales.
- Información interna de proveedores.

---

# 5. Consulta de producto

```text
Cliente
   ↓
Product Page
   ↓
GET /api/v1/products/{slug}
   ↓
Django API
   ↓
Catalog Domain
   ↓
PostgreSQL
   ↓
Product Response
   ↓
Next.js
   ↓
Cliente
```

La respuesta deberá incluir las variantes disponibles para que el cliente pueda seleccionar:

```text
Producto
├── Variante
│   ├── Talla
│   ├── Color
│   ├── SKU
│   └── Disponibilidad
```

---

# 6. Gestión de imágenes

Las imágenes se almacenarán en Cloudinary.

Flujo administrativo:

```text
Administrador
   ↓
Admin Panel
   ↓
Upload Product Image
   ↓
Django API
   ↓
Cloudinary
   ↓
Asset / URL
   ↓
Django
   ↓
PostgreSQL
```

La base de datos almacenará la referencia necesaria para utilizar el recurso.

No se almacenarán archivos de imagen directamente en PostgreSQL.

---

# 7. Carrito local

El carrito será gestionado inicialmente en el navegador.

```text
Cliente
   ↓
Storefront
   ↓
Local Cart
```

El carrito podrá contener:

```text
Cart
├── Product Variant
├── Quantity
└── Local Price Reference
```

El precio almacenado localmente es únicamente informativo.

El backend recalculará y validará el precio durante checkout.

---

# 8. Checkout

El checkout comienza cuando el cliente confirma que desea comprar el contenido del carrito.

```text
Cart
   ↓
Checkout Form
   ↓
Contact Data
   ↓
Shipping Address
   ↓
Order Request
   ↓
Django API
```

La solicitud deberá incluir únicamente la información necesaria para procesar la operación.

El cliente no deberá poder establecer unilateralmente:

- Precio final.
- Total.
- Estado de pago.
- Estado de orden.
- Stock disponible.

---

# 9. Validación del checkout

Antes de crear una orden, Django deberá validar nuevamente:

```text
Checkout Request
       ↓
Validate Product
       ↓
Validate Variant
       ↓
Validate Quantity
       ↓
Validate Availability
       ↓
Get Current Price
       ↓
Calculate Totals
       ↓
Create Order
```

La información enviada desde el navegador se considera no confiable.

---

# 10. Creación de Order

La orden se crea antes de completar definitivamente el pago.

```text
Checkout
   ↓
Validate Cart
   ↓
Create Order
   ↓
Order Status = PENDING_PAYMENT
   ↓
Create Payment
```

La orden deberá conservar una fotografía histórica de los valores comerciales relevantes.

Especialmente:

```text
Order Item
├── Product
├── Variant
├── SKU
├── Quantity
├── Unit Price
└── Subtotal
```

---

# 11. Creación del Payment

Después de crear la orden:

```text
Order
   │
   │ PENDING_PAYMENT
   ▼
Payment Service
   │
   ▼
Payment Provider
   │
   ▼
Payment Session / Checkout
   │
   ▼
Cliente
```

La respuesta del proveedor podrá incluir un identificador externo y la información necesaria para continuar el pago.

---

# 12. Pago exitoso

El cliente completa el pago mediante la pasarela.

El frontend no deberá considerar por sí solo que el pago es definitivo.

El estado final deberá confirmarse mediante el mecanismo oficial del proveedor.

```text
Cliente
   ↓
Payment Provider
   ↓
Payment Approved
   ↓
Webhook
   ↓
Django
```

---

# 13. Webhook de pago

El webhook es un flujo crítico.

```text
Payment Provider
       │
       │ POST webhook
       ▼
Django API
       │
       ▼
Validate Signature
       │
       ▼
Validate Payload
       │
       ▼
Check Event Idempotency
       │
       ▼
Find Payment
       │
       ▼
Update Payment
       │
       ▼
Process Order
```

El sistema no deberá confiar únicamente en información enviada por el navegador.

---

# 14. Idempotencia de Webhooks

Los webhooks pueden ser enviados más de una vez.

Por ejemplo:

```text
Webhook #1
Webhook #1
Webhook #1
```

El sistema deberá procesar el evento de manera idempotente.

Conceptualmente:

```text
External Event ID
       ↓
¿Ya procesado?
   ┌───┴───┐
   │       │
  Sí      No
   │       │
   ▼       ▼
 Ignorar  Procesar
```

La base de datos deberá disponer de mecanismos para impedir el procesamiento duplicado de eventos críticos.

---

# 15. Confirmación de orden e inventario

Este es uno de los flujos más importantes del sistema.

Cuando el pago sea confirmado:

```text
Payment Approved
       ↓
BEGIN TRANSACTION
       ↓
Obtener Order
       ↓
Validar estado de Payment
       ↓
Validar estado de Order
       ↓
Validar Stock
       ↓
¿Stock suficiente?
```

Si existe stock:

```text
Stock suficiente
       ↓
Decrementar stock
       ↓
Actualizar Payment
       ↓
Actualizar Order
       ↓
Registrar cambios
       ↓
COMMIT
```

Si no existe stock:

```text
Stock insuficiente
       ↓
ROLLBACK
       ↓
No confirmar Order
       ↓
Registrar incidencia
```

La implementación concreta deberá utilizar mecanismos de concurrencia de PostgreSQL/Django adecuados para impedir sobreventas.

---

# 16. Concurrencia de inventario

Ejemplo:

```text
Stock = 1
```

Dos pagos intentan confirmar simultáneamente:

```text
Cliente A ──────┐
                ├── Confirmación
Cliente B ──────┘
```

El backend deberá garantizar que:

```text
Stock inicial = 1

Cliente A → -1 → Stock = 0
Cliente B → NO PUEDE descontar
```

No se deberá utilizar simplemente:

```text
stock = stock - 1
```

sin control transaccional.

La implementación deberá considerar locking y condiciones atómicas.

---

# 17. Estado de la Order después del pago

Flujo esperado:

```text
Order
   │
   └── PENDING_PAYMENT
           │
           ▼
       Payment
           │
      ┌────┴────┐
      │         │
  Approved    Failed
      │         │
      ▼         ▼
 Confirmed   Payment Failed
```

Los nombres definitivos de los estados serán definidos en el diseño del dominio.

---

# 18. Confirmación al cliente

Después de confirmar correctamente la orden:

```text
Order Confirmed
      ↓
Notification Service
      ↓
Email Provider
      ↓
Cliente
```

El correo deberá incluir información como:

- Número de orden.
- Productos.
- Cantidades.
- Total.
- Información de envío.
- Estado.
- Enlace seguro para consultar la orden.

---

# 19. Consulta de pedido como invitado

El cliente podrá consultar el pedido mediante un enlace seguro recibido por correo.

```text
Cliente
   ↓
Order Link
   ↓
Next.js
   ↓
Token
   ↓
Django API
   ↓
Validate Token
   ↓
Find Order
   ↓
Return Safe Order Data
   ↓
Next.js
   ↓
Cliente
```

El token no deberá otorgar acceso administrativo.

La respuesta deberá contener únicamente información apropiada para el cliente.

---

# 20. Envío

Una vez confirmada la orden y preparada para despacho:

```text
Confirmed Order
      ↓
Shipping Service
      ↓
Shipping Provider
      ↓
Shipment Created
      ↓
Tracking Number
      ↓
Django
      ↓
Order / Shipment Updated
```

Cuando el proveedor lo soporte:

```text
Shipping Provider
      ↓
Webhook / Event
      ↓
Django
      ↓
Update Shipment Status
```

---

# 21. Actualización de envío

Ejemplo:

```text
Shipment
   ↓
Pending
   ↓
Prepared
   ↓
Shipped
   ↓
In Transit
   ↓
Delivered
```

Los estados definitivos dependerán del modelo operativo y del proveedor.

---

# 22. Notificación de envío

Cuando el pedido sea despachado:

```text
Shipment Status = Shipped
        ↓
Notification Service
        ↓
Email Provider
        ↓
Cliente
```

El mensaje podrá incluir:

- Número de orden.
- Empresa de envío.
- Número de tracking.
- Enlace de seguimiento cuando esté disponible.

---

# 23. Devolución

Flujo general:

```text
Cliente
   ↓
Solicitud de devolución
   ↓
Django
   ↓
Return Request
   ↓
Administrador
   ↓
Review
   ↓
Approve / Reject
```

Si es aprobada:

```text
Return Approved
      ↓
Recepción del producto
      ↓
Validación
      ↓
Refund
      ↓
Inventory Update
      ↓
Return Closed
```

El flujo exacto dependerá de las políticas comerciales de NORTE y del proveedor de pagos.

---

# 24. Queja o solicitud

```text
Cliente
   ↓
Complaint / Support Request
   ↓
Django
   ↓
Complaint Record
   ↓
Admin Panel
   ↓
Administrador
   ↓
Resolution
   ↓
Closed
```

La solicitud podrá asociarse a una orden cuando corresponda.

---

# 25. Recuperación de contraseña

Flujo administrativo:

```text
Administrador
      ↓
Forgot Password
      ↓
Django
      ↓
Generate Reset Token
      ↓
Email Provider
      ↓
Administrador
      ↓
Reset Password
      ↓
Django
      ↓
Invalidate Token
      ↓
Password Updated
```

El token deberá:

- Tener expiración.
- Ser de un solo uso.
- No revelar información sensible.
- Invalidarse después de utilizarse.

---

# 26. Gestión de catálogo por administrador

## Crear producto

```text
Administrador
      ↓
Admin Panel
      ↓
POST /api/v1/products
      ↓
Django
      ↓
Validate Data
      ↓
Create Product
      ↓
PostgreSQL
```

## Editar producto

```text
Administrador
      ↓
Admin Panel
      ↓
PUT/PATCH
      ↓
Django
      ↓
Validate
      ↓
Update Product
      ↓
PostgreSQL
```

## Desactivar producto

```text
Administrador
      ↓
Admin Panel
      ↓
Django
      ↓
Update Product Status
      ↓
PostgreSQL
```

Se recomienda evitar eliminar físicamente información que pueda ser necesaria para preservar el historial de órdenes.

---

# 27. Gestión de inventario

Los cambios administrativos de inventario deberán pasar por el backend.

```text
Administrador
      ↓
Admin Panel
      ↓
Inventory API
      ↓
Inventory Service
      ↓
PostgreSQL
```

Los cambios deberán poder distinguir entre:

- Venta.
- Ajuste.
- Devolución.
- Corrección.
- Entrada.

La estrategia definitiva de auditoría de movimientos será documentada en el diseño de inventario.

---

# 28. Flujo de autenticación administrativa

```text
Administrador
      ↓
POST /api/v1/auth/login
      ↓
Django
      ↓
Validate Credentials
      ↓
Create Session
      ↓
Secure Cookie
      ↓
Admin Panel
```

En solicitudes posteriores:

```text
Admin Panel
      ↓
Session Cookie
      ↓
Django
      ↓
Authenticate
      ↓
Authorize
      ↓
Process Request
```

---

# 29. Flujo de autorización

La seguridad debe aplicarse en el backend.

```text
Request
   ↓
Authentication
   ↓
Authenticated?
 ┌─┴──┐
No   Yes
│     │
▼     ▼
401  Authorization
          ↓
       Allowed?
        ┌─┴──┐
       No   Yes
       │      │
       ▼      ▼
      403   Execute
```

En el MVP existe un único rol administrativo.

---

# 30. Manejo de errores externos

Las integraciones externas pueden fallar.

Ejemplo:

```text
Django
   ↓
Payment Provider
   ↓
Timeout
```

El sistema no deberá asumir que una solicitud fallida implica automáticamente que la operación nunca ocurrió.

Deberá mantener estados adecuados:

```text
Pending
Processing
Confirmed
Failed
Unknown
```

cuando el dominio lo requiera.

Las operaciones críticas deberán poder reconciliarse posteriormente.

---

# 31. Reintentos

Los reintentos deberán utilizarse únicamente cuando la operación sea segura para repetir.

Ejemplos apropiados:

- Consulta de estado.
- Recuperación de información.
- Algunas notificaciones.

Ejemplos que requieren especial cuidado:

- Crear un pago.
- Crear un envío.
- Aplicar un reembolso.

Para estas operaciones deberá existir idempotencia o un identificador de operación que permita evitar duplicados.

---

# 32. Flujo completo consolidado

```text
                    CLIENTE
                       │
                       ▼
                  Storefront
                       │
                       ▼
                  Local Cart
                       │
                       ▼
                    Checkout
                       │
                       ▼
                 Django API
                       │
                       ▼
              Validate Cart
                       │
                       ▼
                 Create Order
                       │
                       ▼
              PENDING_PAYMENT
                       │
                       ▼
                Payment Service
                       │
                       ▼
              Payment Provider
                       │
                 ┌─────┴─────┐
                 │           │
              Approved      Failed
                 │           │
                 ▼           ▼
              Webhook     Payment Failed
                 │
                 ▼
             Django API
                 │
                 ▼
          Validate Webhook
                 │
                 ▼
          Idempotency Check
                 │
                 ▼
          BEGIN TRANSACTION
                 │
                 ▼
          Validate Inventory
                 │
            ┌────┴────┐
            │         │
         Enough    Insufficient
            │         │
            ▼         ▼
       Decrement    ROLLBACK
         Stock         │
            │          ▼
            ▼       Incident
       Confirm Order
            │
            ▼
       Create Shipment
            │
            ▼
      Shipping Provider
            │
            ▼
         Tracking
            │
            ▼
       Email Provider
            │
            ▼
          Cliente
```

---

# 33. Flujo de datos y fuente de verdad

| Dato                        | Fuente de verdad               |
| --------------------------- | ------------------------------ |
| Producto                    | PostgreSQL                     |
| Categoría                   | PostgreSQL                     |
| Variante                    | PostgreSQL                     |
| Precio actual               | PostgreSQL                     |
| Precio histórico            | Order Item en PostgreSQL       |
| Stock                       | PostgreSQL                     |
| Carrito temporal            | Navegador                      |
| Orden                       | PostgreSQL                     |
| Estado de pago              | PostgreSQL + proveedor externo |
| Estado de envío             | PostgreSQL + proveedor externo |
| Imágenes                    | Cloudinary                     |
| Usuario administrativo      | PostgreSQL / Django            |
| Sesión administrativa       | Django                         |
| Token de consulta de pedido | Backend                        |
| Estado final de webhook     | PostgreSQL                     |

---

# 34. Reglas críticas de consistencia

## Regla 1

El cliente nunca determina el precio definitivo.

```text
Frontend Price
      ≠
Fuente de verdad
```

## Regla 2

El cliente nunca determina el stock definitivo.

```text
Frontend Stock
      ≠
Fuente de verdad
```

## Regla 3

El frontend nunca confirma definitivamente un pago.

```text
Frontend
      ≠
Payment Authority
```

## Regla 4

Los webhooks deben ser idempotentes.

## Regla 5

Las operaciones críticas de inventario deben ser transaccionales.

## Regla 6

Las órdenes deben conservar precios históricos.

## Regla 7

Las integraciones externas deben soportar fallos sin corromper el estado interno.

## Regla 8

El backend es responsable de autorización.

---

# 35. Flujos que requieren pruebas de integración

Los siguientes flujos deberán contar con pruebas de integración:

- Checkout exitoso.
- Checkout con producto agotado.
- Checkout con precio modificado.
- Pago aprobado.
- Pago rechazado.
- Webhook duplicado.
- Webhook inválido.
- Confirmación concurrente de inventario.
- Consulta de pedido con token válido.
- Consulta de pedido con token expirado.
- Recuperación de contraseña.
- Creación de envío.
- Actualización de tracking.
- Devolución.
- Reembolso.

---

# 36. Flujos que requieren especial atención en producción

Los siguientes escenarios deben considerarse críticos:

```text
1. Pago aprobado pero webhook retrasado.
2. Webhook recibido varias veces.
3. Pago aprobado pero stock insuficiente.
4. Timeout al crear pago.
5. Timeout al crear envío.
6. Proveedor externo temporalmente caído.
7. Dos clientes intentando comprar la última unidad.
8. Reembolso duplicado.
9. Orden creada pero pago no iniciado correctamente.
10. Pago confirmado pero actualización interna fallida.
```

Estos casos deberán contemplarse en el diseño técnico y operativo.

---

# 37. Principio rector

> Toda operación crítica debe tener una fuente de verdad clara, ser consistente ante concurrencia y poder recuperarse de fallos parciales de servicios externos.

La plataforma debe asumir que:

```text
La red falla.
Los proveedores fallan.
Los webhooks se duplican.
Los usuarios cierran el navegador.
Dos clientes pueden comprar simultáneamente.
```

La arquitectura deberá diseñarse para mantener la consistencia del negocio incluso bajo estas condiciones.
