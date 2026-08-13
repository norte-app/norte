# NORTE — Architecture

## 1. Propósito

Este documento define la arquitectura técnica de alto nivel de NORTE.

Su objetivo es establecer:

- Los principales componentes del sistema.
- Las responsabilidades de cada componente.
- La comunicación entre aplicaciones y servicios.
- Las decisiones arquitectónicas adoptadas.
- Los límites entre frontend, backend, persistencia e integraciones.
- Los principios que deberán guiar la implementación.

Las decisiones pendientes se mantienen explícitamente identificadas y no deberán considerarse definitivas hasta ser aprobadas por el equipo.

---

# 2. Visión general

NORTE será una plataforma de comercio electrónico basada en una arquitectura web desacoplada entre frontend y backend.

```text
                    INTERNET
                       │
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
     Next.js Web               Admin UI
     Storefront                /admin
          │                         │
          └────────────┬────────────┘
                       │
                       ▼
                 Django REST API
                       │
          ┌────────────┼────────────┐
          │            │            │
          ▼            ▼            ▼
     PostgreSQL     Cloudinary   External APIs
                                  │
                           ┌──────┴──────┐
                           │             │
                       Payments      Shipping
```

La aplicación frontend se desplegará en Vercel.

El backend se desplegará inicialmente en Railway.

PostgreSQL será Neon, no el addon de Railway.

---

# 3. Principios arquitectónicos

## 3.1. Separación de responsabilidades

Cada componente deberá tener una responsabilidad clara.

```text
Frontend
    ↓
API
    ↓
Application / Services
    ↓
Domain
    ↓
Persistence
```

La interfaz no deberá implementar reglas de negocio críticas.

## 3.2. Backend como fuente de verdad

El backend será la autoridad para:

- Precios.
- Disponibilidad.
- Inventario.
- Órdenes.
- Pagos.
- Estados.
- Autorización.
- Reglas de negocio.

El frontend podrá mantener información temporal para mejorar la experiencia, pero no será considerado fuente de verdad.

## 3.3. Seguridad en profundidad

La seguridad no dependerá de controles visuales del frontend.

Las operaciones administrativas deberán estar protegidas en el backend.

Las credenciales y secretos deberán mantenerse fuera del código fuente.

## 3.4. Integraciones desacopladas

Las integraciones externas deberán aislarse mediante interfaces o adapters cuando sea necesario.

```text
PaymentService
      │
      ▼
PaymentProvider
      │
      ├── Provider A
      └── Provider B
```

El mismo principio se aplicará a envíos y otros proveedores externos.

## 3.5. Complejidad proporcional

No se adoptarán tecnologías o patrones únicamente por tendencia.

La solución utilizará abstracciones cuando resuelvan un problema real, evitando sobreingeniería.

---

# 4. Monorepo

El proyecto utilizará un monorepo administrado mediante:

- pnpm.
- Turborepo.

Estructura inicial:

```text
norte/
│
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│   └── ...
│
├── docs/
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

## 4.1. apps/web

Aplicación Next.js responsable del frontend.

Inicialmente contendrá:

```text
Storefront
    +
Admin Panel
```

El panel administrativo se expondrá inicialmente mediante una ruta como:

```text
/admin
```

Esta decisión permite comenzar con una sola aplicación Next.js y conservar la posibilidad de separar posteriormente el panel administrativo si la complejidad lo justifica.

## 4.2. apps/api

Aplicación Django responsable de:

- API REST.
- Autenticación.
- Autorización.
- Lógica de negocio.
- Persistencia.
- Integraciones.
- Procesamiento de webhooks.

## 4.3. packages

Los packages compartidos deberán crearse solamente cuando exista una necesidad real de reutilización.

Posibles ejemplos futuros:

```text
packages/
├── ui/
├── config/
├── eslint-config/
└── types/
```

No se deberán crear packages artificialmente para cumplir una estructura.

---

# 5. Frontend

## 5.1. Tecnología

El frontend utilizará:

- Next.js.
- React.
- TypeScript.

## 5.2. Responsabilidades

El frontend será responsable de:

- Renderizar la experiencia de usuario.
- Mostrar catálogo.
- Gestionar interacción del carrito.
- Ejecutar checkout.
- Presentar estados.
- Consumir la API.
- Gestionar navegación.
- Gestionar formularios.
- Presentar interfaces administrativas.

No será responsable de determinar:

- Precio definitivo.
- Stock definitivo.
- Confirmación de pago.
- Autorización administrativa.

---

# 6. Storefront

El storefront será la interfaz pública.

Flujo principal:

```text
Cliente
   ↓
Home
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
Confirmación
```

El storefront permitirá compras como invitado.

---

# 7. Admin Panel

El panel administrativo formará inicialmente parte de la misma aplicación Next.js.

Ruta conceptual:

```text
/admin
```

El acceso estará protegido por autenticación.

Las operaciones administrativas serán autorizadas por Django.

El frontend podrá ocultar o mostrar elementos según el estado de autenticación, pero nunca deberá considerarse una barrera de seguridad.

---

# 8. Backend

## 8.1. Tecnología

El backend utilizará:

- Python.
- Django.
- Django REST Framework.

## 8.2. Organización por dominio

El backend se organizará modularmente por dominios.

Estructura conceptual:

```text
apps/api/
│
├── config/
│
└── apps/
    ├── catalog/
    ├── inventory/
    ├── orders/
    ├── payments/
    ├── shipping/
    ├── returns/
    ├── complaints/
    ├── users/
    └── notifications/
```

Los nombres definitivos podrán ajustarse durante la implementación.

---

# 9. Service Layer

El backend utilizará una capa de servicios para operaciones de negocio que requieran coordinación entre componentes.

Ejemplo:

```text
API View
   │
   ▼
CreateOrderService
   │
   ├── Validate Cart
   ├── Validate Prices
   ├── Validate Stock
   ├── Create Order
   └── Initiate Payment
```

La capa de servicios no deberá convertirse en una capa obligatoria para cada operación CRUD simple.

Su objetivo es encapsular casos de uso y reglas de negocio complejas.

---

# 10. Persistencia

PostgreSQL 16 es la base de datos principal.

- Development: Docker (`postgres:16-alpine`).
- Staging y Production: Neon.

El ORM utilizado será el ORM nativo de Django inicialmente.

La base de datos deberá encargarse de garantizar:

- Integridad referencial.
- Constraints.
- Unicidad.
- Consistencia transaccional.
- Relaciones.
- Índices.

Las decisiones detalladas del modelo se documentarán en:

```text
docs/06-database/schema.md
```

---

# 11. Identificadores

Se utilizarán identificadores internos y públicos diferenciados cuando resulte conveniente.

Conceptualmente:

```text
Order
├── Internal ID
└── Public Order Number
```

El identificador interno estará orientado a la persistencia y relaciones internas.

El identificador público estará orientado a comunicación con clientes y operaciones.

Ejemplo conceptual:

```text
Internal ID:
123

Public Number:
NRT-2026-000123
```

El formato definitivo será definido posteriormente.

---

# 12. Autenticación administrativa

La autenticación administrativa utilizará sesiones de Django.

Flujo:

```text
Admin
  │
  ▼
Login
  │
  ▼
Django Authentication
  │
  ▼
Session Cookie
  │
  ▼
Protected API
```

Las cookies de sesión deberán configurarse con medidas de seguridad apropiadas, incluyendo cuando corresponda:

- HttpOnly.
- Secure.
- SameSite.

La configuración exacta dependerá del ambiente.

---

# 13. Recuperación de contraseña

El administrador dispondrá de recuperación de contraseña mediante correo electrónico.

Flujo:

```text
Admin
  │
  ▼
Forgot Password
  │
  ▼
Django
  │
  ▼
Secure Token
  │
  ▼
Email
  │
  ▼
Reset Password
```

Los tokens deberán ser de un solo uso y contar con expiración.

---

# 14. Autenticación de clientes

No existirán cuentas de clientes en el MVP.

Los clientes realizarán compras como invitados.

La identificación posterior de una orden se realizará mediante un mecanismo seguro basado en token enviado al correo electrónico del comprador.

---

# 15. Carrito

El carrito se gestionará inicialmente en el navegador.

```text
Browser
   │
   └── Local Cart
```

El carrito local no será considerado fuente de verdad.

Antes de crear la orden, el backend deberá volver a validar:

- Producto.
- Variante.
- Precio.
- Disponibilidad.
- Stock.
- Cantidad.

Flujo:

```text
Local Cart
    ↓
Checkout
    ↓
Backend Validation
    ↓
Order
```

Esto evita confiar en información manipulable del cliente.

---

# 16. Órdenes

La orden se creará antes de completar definitivamente el pago.

```text
Checkout
   ↓
Validate Cart
   ↓
Create Order
   ↓
Order = Pending Payment
   ↓
Create Payment
   ↓
Payment Gateway
```

Si el pago es confirmado:

```text
Payment Approved
   ↓
Order Confirmed
```

Si falla:

```text
Payment Failed
   ↓
Order remains traceable
```

Los estados definitivos serán definidos en el diseño funcional.

---

# 17. Snapshot de precios

Las órdenes deberán conservar el precio utilizado en el momento de la compra.

```text
Product
Current Price = ARS 55,000

Order Item
Unit Price = ARS 50,000
```

Si el precio del producto cambia posteriormente, la orden histórica no deberá modificarse.

La información histórica necesaria deberá almacenarse en `OrderItem`.

---

# 18. Inventario

Se utilizará inicialmente una estrategia de control mediante transacciones y validación de stock en el momento de confirmar la operación.

No se implementará inicialmente una reserva temporal de inventario.

Flujo conceptual:

```text
Checkout
   ↓
Order Pending Payment
   ↓
Payment Confirmation
   ↓
Database Transaction
   ↓
Validate Available Stock
   ↓
Decrease Stock
   ↓
Confirm Order
```

La actualización del stock deberá realizarse de forma atómica para evitar sobreventas bajo concurrencia.

Si la operación no puede garantizar stock suficiente, deberá fallar de forma controlada y no dejar el inventario en un estado inconsistente.

La estrategia concreta de locking y actualización será definida durante el diseño del dominio de inventario.

---

# 19. Pagos

El proveedor de pagos todavía no ha sido seleccionado.

Por este motivo, el backend no deberá acoplar el dominio de órdenes directamente a una implementación concreta.

Se recomienda una abstracción:

```text
PaymentService
      │
      ▼
PaymentProvider
      │
      └── Concrete Provider
```

La integración concreta se implementará una vez seleccionado el proveedor.

---

# 20. Webhooks

Los servicios externos podrán enviar eventos mediante webhooks.

```text
External Provider
       │
       ▼
POST /api/v1/webhooks/...
       │
       ▼
Validate Signature
       │
       ▼
Validate Payload
       │
       ▼
Process Event
       │
       ▼
Update Domain
```

Los webhooks deberán:

- Validar autenticidad.
- Ser idempotentes.
- Registrar eventos relevantes.
- Evitar procesar dos veces el mismo evento.
- No confiar ciegamente en datos provenientes del proveedor.

---

# 21. Envíos

El proveedor de envíos todavía no ha sido seleccionado.

El backend deberá aislar la integración mediante una abstracción similar a:

```text
ShippingService
      │
      ▼
ShippingProvider
      │
      └── Concrete Provider
```

La integración podrá posteriormente soportar:

- Creación de envío.
- Tracking.
- Consulta de estado.
- Actualización de estado.

---

# 22. Imágenes

Las imágenes de productos se almacenarán mediante Cloudinary.

Flujo conceptual:

```text
Admin
  │
  ▼
Admin Panel
  │
  ▼
Django
  │
  ▼
Cloudinary
  │
  ▼
Image URL / Asset
```

Las imágenes no se almacenarán directamente como archivos binarios en PostgreSQL.

La base de datos conservará la información necesaria para identificar y utilizar los recursos almacenados en Cloudinary.

---

# 23. Notificaciones

El proveedor de correo todavía no ha sido seleccionado.

El backend deberá abstraer el envío de correo para evitar acoplar la lógica de negocio a un proveedor concreto.

```text
NotificationService
       │
       ▼
EmailProvider
       │
       └── Concrete Provider
```

Se contemplan inicialmente:

- Confirmación de compra.
- Actualizaciones de envío.
- Recuperación de contraseña.
- Enlace seguro para consultar pedidos.

---

# 24. API

La API estará versionada desde el inicio.

Base:

```text
/api/v1/
```

Los recursos se organizarán por dominio.

Ejemplos conceptuales:

```text
/api/v1/catalog/
/api/v1/products/
/api/v1/categories/
/api/v1/cart/
/api/v1/orders/
/api/v1/payments/
/api/v1/shipping/
/api/v1/returns/
/api/v1/complaints/
/api/v1/admin/
/api/v1/webhooks/
```

Los endpoints definitivos serán documentados mediante OpenAPI.

---

# 25. Infraestructura

La infraestructura inicial utilizará:

```text
Frontend
   ↓
Vercel

Backend
   ↓
Railway

Database
   ↓
PostgreSQL
   ↓
Neon
```

Cloudinary será utilizado para almacenamiento y gestión de imágenes.

La pasarela de pagos, proveedor de envíos y proveedor de correo serán definidos posteriormente.

---

# 26. Ambientes

Se utilizarán al menos:

```text
Development
Staging
Production
```

Flujo de promoción (canónico en `docs/03-development/git-workflow.md`):

```text
feature/* | fix/*
        ↓
   PR → staging
        ↓
     CI passed
        ↓
      merged
        ↓
    PR → main
        ↓
     CI passed
        ↓
      merged
        ↓
       prod
```

La configuración y credenciales deberán mantenerse separadas por ambiente.

---

# 27. Estrategia de ramas

El equipo trabajará con:

```text
staging
main
feature/*
fix/*
```

Las ramas de trabajo se integran en `staging` mediante Pull Request. La promoción a producción es un PR de `staging` hacia `main`.

No existe la rama `develop`.

Las reglas específicas están en:

```text
docs/03-development/git-workflow.md
docs/03-development/team-rules.md
```

---

# 28. CI/CD

El pipeline deberá validar automáticamente los cambios antes de integrarlos.

```text
Pull Request
     ↓
Install Dependencies
     ↓
Lint
     ↓
Type Check
     ↓
Tests
     ↓
Build
     ↓
Review
     ↓
Merge
```

Después del merge:

```text
staging  →  Deploy Staging
main     →  Deploy Production
```

La implementación del pipeline está en `docs/08-devops/ci-cd.md`.

---

# 29. Docker

Docker será utilizado para:

- Desarrollo.
- CI.
- Producción.

Los servicios deberán contar con imágenes reproducibles y configuraciones específicas por ambiente cuando sea necesario.

Se recomienda utilizar builds multi-stage para reducir el tamaño de las imágenes de producción.

---

# 30. Observabilidad

La plataforma deberá disponer progresivamente de:

- Logs.
- Health checks.
- Monitoreo.
- Registro de errores.
- Métricas básicas.

La solución concreta de observabilidad será definida durante la implementación de DevOps.

---

# 31. Seguridad

La arquitectura deberá contemplar:

- HTTPS.
- Sesiones seguras.
- Cookies HttpOnly.
- Protección CSRF cuando corresponda.
- Validación de entradas.
- Autorización en backend.
- Gestión segura de secretos.
- Validación de webhooks.
- Rate limiting cuando sea necesario.
- Manejo seguro de errores.
- Protección de endpoints administrativos.

No se almacenarán datos sensibles de tarjetas de pago en la plataforma.

El procesamiento de información financiera sensible será delegado a la pasarela seleccionada.

---

# 32. 2FA

La autenticación de dos factores no será obligatoria en el MVP inicial.

Sin embargo, la arquitectura deberá permitir incorporarla posteriormente al flujo de autenticación administrativa sin rediseñar completamente el sistema.

---

# 33. Escalabilidad

La arquitectura inicial está diseñada para permitir crecimiento progresivo.

Los principales puntos de escalabilidad serán:

```text
Next.js
   ↓
Vercel Scaling

Django
   ↓
Railway Scaling

PostgreSQL
   ↓
Managed Database Scaling

Cloudinary
   ↓
Media Scaling
```

No se introducirá Kubernetes, microservicios u otra infraestructura de alta complejidad mientras no exista una necesidad real.

---

# 34. Decisiones arquitectónicas confirmadas

| Decisión                          | Estado             |
| --------------------------------- | ------------------ |
| Monorepo                          | Confirmado         |
| pnpm                              | Confirmado         |
| Turborepo                         | Confirmado         |
| Next.js                           | Confirmado         |
| Una app frontend inicialmente     | Confirmado         |
| Admin dentro de la app web        | Confirmado         |
| Django                            | Confirmado         |
| Django REST Framework             | Confirmado         |
| Django modular por dominio        | Confirmado         |
| Service Layer                     | Confirmado         |
| PostgreSQL                        | Confirmado         |
| Neon (staging + production)       | Confirmado         |
| IDs internos + públicos           | Confirmado         |
| Cloudinary                        | Confirmado         |
| Guest Checkout                    | Confirmado         |
| Carrito local                     | Confirmado         |
| Backend como fuente de verdad     | Confirmado         |
| Order antes de Payment            | Confirmado         |
| Snapshot de precios               | Confirmado         |
| Inventario sin reserva temporal   | Confirmado         |
| Validación transaccional de stock | Confirmado         |
| Webhooks                          | Confirmado         |
| Django Sessions                   | Confirmado         |
| 2FA                               | Futuro / preparado |
| Docker                            | Confirmado         |
| Vercel                            | Confirmado         |
| Railway                           | Confirmado         |
| Development                       | Confirmado         |
| Staging                           | Confirmado         |
| Production                        | Confirmado         |
| feature/fix → PR staging → CI     | Confirmado         |
| staging → PR main → CI → prod     | Confirmado         |

---

# 35. Decisiones pendientes

Las siguientes decisiones deberán cerrarse antes de implementar las integraciones correspondientes:

- [ ] Pasarela de pagos.
- [ ] Proveedor de envíos.
- [ ] Proveedor de correo.
- [ ] Estrategia definitiva de observabilidad.
- [ ] Política de backups.
- [ ] Política de retención de logs.
- [ ] Rate limiting.
- [ ] Estrategia definitiva de CDN/cache cuando sea necesaria.
- [ ] Política de recuperación ante desastres.

---

# 36. Decisiones que requieren ADR

Se recomienda crear ADRs para:

```text
ADR-001 — Monorepo con Turborepo
ADR-002 — Frontend único Next.js con Admin integrado
ADR-003 — Django modular por dominio
ADR-004 — Service Layer
ADR-005 — Django Sessions para administración
ADR-006 — Estrategia de inventario sin reserva temporal
ADR-007 — Abstracción de proveedores de pago
ADR-008 — Cloudinary para media
ADR-009 — Vercel + Railway
ADR-010 — Neon para PostgreSQL de staging y production
```

Las decisiones con impacto significativo deberán registrarse antes o durante su implementación.

---

# 37. Diagrama de alto nivel

```text
                              CLIENTES
                                  │
                                  ▼
                         ┌─────────────────┐
                         │     Vercel      │
                         │    Next.js      │
                         │                 │
                         │ ┌─────────────┐ │
                         │ │ Storefront  │ │
                         │ ├─────────────┤ │
                         │ │ Admin Panel │ │
                         │ └─────────────┘ │
                         └────────┬────────┘
                                  │
                                  │ HTTPS / REST
                                  ▼
                         ┌─────────────────┐
                         │    Railway      │
                         │                 │
                         │ Django + DRF    │
                         │                 │
                         │ ┌─────────────┐ │
                         │ │   Catalog   │ │
                         │ │ Inventory   │ │
                         │ │ Orders      │ │
                         │ │ Payments    │ │
                         │ │ Shipping    │ │
                         │ │ Returns     │ │
                         │ │ Complaints  │ │
                         │ │ Users       │ │
                         │ │Notifications │ │
                         │ └─────────────┘ │
                         └───────┬─────────┘
                                 │
                ┌────────────────┼────────────────┐
                │                │                │
                ▼                ▼                ▼
         ┌─────────────┐  ┌────────────┐  ┌──────────────┐
         │ PostgreSQL  │  │ Cloudinary │  │   External   │
         │    Neon     │  │   Images   │  │  Providers   │
         └─────────────┘  └────────────┘  └──────┬───────┘
                                                  │
                                      ┌───────────┼───────────┐
                                      │           │           │
                                      ▼           ▼           ▼
                                   Payment     Shipping    Email
                                   Provider    Provider    Provider
```

---

# 38. Resumen

La arquitectura de NORTE prioriza una solución modular, mantenible y pragmática.

El sistema comenzará con:

```text
Monorepo
   │
   ├── Next.js
   │     ├── Storefront
   │     └── Admin
   │
   └── Django
         ├── Catalog
         ├── Inventory
         ├── Orders
         ├── Payments
         ├── Shipping
         ├── Returns
         ├── Complaints
         ├── Users
         └── Notifications
```

La infraestructura inicial será:

```text
Vercel
   │
   └── Next.js

Railway
   └── Django

Neon
   └── PostgreSQL

Cloudinary
   └── Product Media
```

Las integraciones externas se mantendrán desacopladas mediante servicios y adapters.

El objetivo arquitectónico es construir una base sólida para el MVP sin introducir complejidad innecesaria, manteniendo la posibilidad de evolucionar hacia mayores niveles de escala y separación cuando el negocio lo requiera.
