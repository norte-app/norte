# NORTE — System Context

## 1. Propósito

Este documento describe el contexto externo de la plataforma NORTE.

Su objetivo es identificar:

- Actores que interactúan con el sistema.
- Aplicaciones que forman parte de NORTE.
- Servicios externos.
- Responsabilidades principales de cada sistema.
- Flujos de comunicación de alto nivel.

Este documento no describe detalles internos de implementación. Esos detalles se documentan en `architecture.md` y en los documentos específicos de cada dominio.

---

# 2. Sistema principal

El sistema principal es la plataforma de comercio electrónico **NORTE**.

NORTE permite:

- Explorar productos.
- Seleccionar variantes.
- Gestionar un carrito.
- Realizar checkout como invitado.
- Procesar pagos.
- Registrar órdenes.
- Gestionar inventario.
- Gestionar envíos.
- Gestionar devoluciones.
- Gestionar quejas y solicitudes.
- Administrar el catálogo desde un panel privado.

---

# 3. Actores

## 3.1. Cliente

Persona que utiliza el storefront para comprar productos.

Puede:

- Navegar por el catálogo.
- Consultar productos.
- Seleccionar variantes.
- Agregar productos al carrito.
- Realizar checkout.
- Proporcionar datos de contacto.
- Proporcionar información de envío.
- Realizar pagos.
- Recibir confirmaciones.
- Consultar pedidos mediante un enlace seguro.
- Recibir información de envío.
- Contactar a NORTE.

El cliente no necesita una cuenta para realizar una compra en el MVP.

---

## 3.2. Administrador

Usuario responsable de gestionar la operación de NORTE.

Utiliza el panel administrativo para:

- Gestionar productos.
- Gestionar categorías.
- Gestionar marcas.
- Gestionar variantes.
- Gestionar inventario.
- Gestionar órdenes.
- Gestionar pagos.
- Gestionar envíos.
- Gestionar devoluciones.
- Gestionar quejas y solicitudes.

El administrador es el único rol administrativo contemplado en el MVP.

---

# 4. Canales de interacción

NORTE tendrá inicialmente dos canales principales de interacción con clientes:

```text
Cliente
   │
   ├───────────────► E-commerce
   │
   └───────────────► WhatsApp
```

## 4.1. E-commerce

Canal principal para:

- Descubrimiento de productos.
- Carrito.
- Checkout.
- Pago.
- Consulta de pedidos.

## 4.2. WhatsApp

WhatsApp será utilizado como canal de comunicación y atención al cliente.

No será considerado parte crítica del flujo técnico de checkout.

El sistema no dependerá de WhatsApp para:

- Crear órdenes.
- Confirmar pagos.
- Actualizar inventario.
- Procesar transacciones.

La integración automática con WhatsApp no forma parte del alcance técnico confirmado del MVP.

---

# 5. Componentes internos de NORTE

Desde el punto de vista del contexto, NORTE se compone de:

```text
                    NORTE
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
     Storefront              Admin Panel
      Next.js                  Next.js
          │                       │
          └───────────┬───────────┘
                      │
                      ▼
                 Backend API
                 Django + DRF
                      │
             ┌────────┼────────┐
             │        │        │
             ▼        ▼        ▼
        PostgreSQL Cloudinary External
                              Providers
```

---

# 6. Storefront

El storefront es la interfaz pública del sistema.

Tecnología:

```text
Next.js + React + TypeScript
```

Responsabilidades:

- Renderizar páginas públicas.
- Mostrar catálogo.
- Mostrar productos.
- Mostrar variantes.
- Gestionar carrito local.
- Ejecutar checkout.
- Consumir la API.
- Mostrar estados de compra.
- Mostrar confirmación.
- Permitir consulta segura de pedidos.

El storefront se desplegará en:

```text
Vercel
```

---

# 7. Admin Panel

El panel administrativo formará inicialmente parte de la misma aplicación Next.js.

Ruta conceptual:

```text
/admin
```

Responsabilidades:

- Gestionar catálogo.
- Gestionar inventario.
- Gestionar órdenes.
- Gestionar pagos.
- Gestionar envíos.
- Gestionar devoluciones.
- Gestionar quejas.
- Gestionar configuraciones operativas necesarias.

La interfaz administrativa se desplegará junto con la aplicación Next.js en Vercel.

La autorización real será responsabilidad del backend.

---

# 8. Backend API

El backend es el núcleo de la lógica de negocio de NORTE.

Tecnología:

```text
Django + Django REST Framework
```

Desplegado inicialmente en:

```text
Railway
```

Responsabilidades:

- Exponer API REST.
- Validar solicitudes.
- Aplicar reglas de negocio.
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
- Procesar webhooks.
- Comunicarse con PostgreSQL.
- Comunicarse con servicios externos.

---

# 9. PostgreSQL

PostgreSQL será la base de datos principal.

Se utilizará para persistir información de:

```text
Catalog
Inventory
Orders
Payments
Shipping
Returns
Complaints
Users
Notifications
```

PostgreSQL será administrado en Neon. Railway no hospeda la base.

El frontend no accederá directamente a PostgreSQL.

La comunicación será:

```text
Next.js
   ↓
Django API
   ↓
PostgreSQL
```

---

# 10. Cloudinary

Cloudinary será el proveedor de almacenamiento y gestión de imágenes.

Se utilizará principalmente para:

- Imágenes de productos.
- Recursos multimedia relacionados con el catálogo.

Flujo de alto nivel:

```text
Administrador
      │
      ▼
Admin Panel
      │
      ▼
Django API
      │
      ▼
Cloudinary
```

Django mantendrá la información necesaria para asociar los recursos multimedia con las entidades del catálogo.

Cloudinary no será utilizado como base de datos de negocio.

---

# 11. Payment Provider

El proveedor de pagos todavía no ha sido seleccionado.

Su responsabilidad será:

- Procesar pagos.
- Informar resultados.
- Proporcionar identificadores externos.
- Enviar eventos mediante webhooks cuando corresponda.
- Gestionar operaciones de reembolso cuando estén soportadas.

La relación será:

```text
NORTE
  │
  ▼
Payment Service
  │
  ▼
Payment Provider
```

El proveedor concreto se decidirá posteriormente.

---

# 12. Shipping Provider

El proveedor de envíos todavía no ha sido seleccionado.

Su responsabilidad será gestionar la operación logística.

Podrá proporcionar:

- Creación de envíos.
- Número de seguimiento.
- Estados.
- Información de entrega.
- Eventos de actualización.

Relación:

```text
NORTE
  │
  ▼
Shipping Service
  │
  ▼
Shipping Provider
```

El proveedor concreto se decidirá posteriormente.

---

# 13. Email Provider

El proveedor de correo todavía no ha sido seleccionado.

Será utilizado para:

- Confirmaciones de compra.
- Actualizaciones de envío.
- Recuperación de contraseña.
- Enlaces seguros de consulta de pedidos.

Relación:

```text
NORTE
  │
  ▼
Notification Service
  │
  ▼
Email Provider
```

El proveedor concreto se decidirá posteriormente.

---

# 14. Relaciones principales

## Cliente → Storefront

```text
Cliente
   │
   │ HTTPS
   ▼
Storefront
```

El cliente utiliza el storefront para navegar y comprar.

---

## Administrador → Admin Panel

```text
Administrador
      │
      │ HTTPS
      ▼
Admin Panel
```

El administrador utiliza el panel para gestionar la operación.

---

## Storefront → Backend

```text
Storefront
    │
    │ HTTPS / REST
    ▼
Django API
```

El frontend no contiene la lógica crítica del negocio.

---

## Admin Panel → Backend

```text
Admin Panel
     │
     │ HTTPS / REST
     ▼
Django API
```

Las operaciones administrativas son validadas y autorizadas por Django.

---

## Backend → PostgreSQL

```text
Django
   │
   │ ORM
   ▼
PostgreSQL
```

---

## Backend → Cloudinary

```text
Django
   │
   ▼
Cloudinary
```

---

## Backend → Payment Provider

```text
Django
   │
   ▼
Payment Provider
```

Y:

```text
Payment Provider
      │
      │ Webhook
      ▼
Django
```

---

## Backend → Shipping Provider

```text
Django
   │
   ▼
Shipping Provider
```

Y cuando el proveedor lo soporte:

```text
Shipping Provider
      │
      │ Webhook / Event
      ▼
Django
```

---

## Backend → Email Provider

```text
Django
   │
   ▼
Email Provider
   │
   ▼
Cliente / Administrador
```

---

# 15. Diagrama de contexto

```text
                              ┌──────────────────┐
                              │     Cliente      │
                              └────────┬─────────┘
                                       │
                              HTTPS / Compra
                                       │
                                       ▼
                         ┌─────────────────────────┐
                         │                         │
                         │        NORTE            │
                         │                         │
                         │ ┌─────────────────────┐ │
                         │ │     Storefront      │ │
                         │ │       Next.js       │ │
                         │ └──────────┬──────────┘ │
                         │            │            │
                         │ ┌──────────▼──────────┐ │
                         │ │     Django API      │ │
                         │ │       + DRF         │ │
                         │ └──────────┬──────────┘ │
                         │            │            │
                         │ ┌──────────▼──────────┐ │
                         │ │     Admin Panel     │ │
                         │ │       Next.js       │ │
                         │ └─────────────────────┘ │
                         │                         │
                         └────────────┬────────────┘
                                      │
                  ┌───────────────────┼────────────────────┐
                  │                   │                    │
                  ▼                   ▼                    ▼
           ┌─────────────┐     ┌─────────────┐     ┌───────────────┐
           │ PostgreSQL  │     │ Cloudinary  │     │   External    │
           │             │     │             │     │   Providers   │
           └─────────────┘     └─────────────┘     └───────┬───────┘
                                                            │
                                         ┌──────────────────┼──────────────────┐
                                         │                  │                  │
                                         ▼                  ▼                  ▼
                                  Payment Provider   Shipping Provider   Email Provider
```

---

# 16. Diagrama de actores y canales

```text
                         NORTE
                           │
              ┌────────────┴────────────┐
              │                         │
              ▼                         ▼
          Cliente                  Administrador
              │                         │
        ┌─────┴─────┐                   │
        │           │                   │
        ▼           ▼                   ▼
    Storefront   WhatsApp           Admin Panel
        │                               │
        └──────────────┬────────────────┘
                       ▼
                  Django API
```

WhatsApp representa un canal de comunicación independiente.

No forma parte de la ruta crítica de la transacción de comercio electrónico.

---

# 17. Límites del sistema

## Dentro de NORTE

- Storefront.
- Admin Panel.
- Django API.
- Lógica de negocio.
- PostgreSQL.
- Gestión de órdenes.
- Gestión de inventario.
- Gestión de pagos.
- Gestión de envíos.
- Gestión de devoluciones.
- Gestión de quejas.
- Gestión de notificaciones.

## Fuera de NORTE

- Procesamiento financiero real.
- Infraestructura física de logística.
- Transporte de productos.
- Proveedor de correo.
- Almacenamiento físico de imágenes.
- WhatsApp como plataforma de comunicación.

NORTE se integra con estos sistemas cuando sea necesario.

---

# 18. Reglas de integración

Las integraciones externas deberán cumplir los siguientes principios:

### 18.1. No acoplar el dominio al proveedor

El dominio no deberá depender directamente de una implementación concreta.

### 18.2. Validar respuestas externas

Los datos recibidos desde servicios externos deberán validarse antes de modificar información interna.

### 18.3. Webhooks idempotentes

Los eventos externos deberán poder procesarse de forma segura aunque sean recibidos más de una vez.

### 18.4. Registrar identificadores externos

Cuando una operación dependa de un proveedor externo, NORTE deberá conservar los identificadores necesarios para trazabilidad.

### 18.5. Manejar fallos

Las integraciones deberán contemplar:

- Timeouts.
- Errores.
- Reintentos cuando sean seguros.
- Estados pendientes.
- Fallos parciales.

---

# 19. Dependencias externas

| Sistema           | Propósito                 | Estado                    |
| ----------------- | ------------------------- | ------------------------- |
| Vercel            | Hosting frontend          | Confirmado                |
| Railway           | Backend                   | Confirmado                |
| Neon              | PostgreSQL gestionado     | Confirmado                |
| Cloudinary        | Imágenes                  | Confirmado                |
| Payment Provider  | Pagos                     | Pendiente                 |
| Shipping Provider | Envíos                    | Pendiente                 |
| Email Provider    | Correos                   | Pendiente                 |
| WhatsApp          | Comunicación              | Existente / canal externo |

---

# 20. Consideraciones de evolución

La arquitectura deberá permitir:

- Separar el Admin Panel en una aplicación independiente si aumenta su complejidad.
- Cambiar de proveedor de pagos mediante adapters.
- Cambiar de proveedor de envíos mediante adapters.
- Cambiar de proveedor de correo mediante adapters.
- Incorporar 2FA.
- Incorporar cuentas de clientes.
- Incorporar nuevos mercados.
- Incorporar nuevas monedas.
- Escalar el backend.
- Escalar PostgreSQL.
- Incorporar observabilidad avanzada.

Estas posibilidades no forman parte del MVP, pero no deberán ser bloqueadas deliberadamente por decisiones actuales.

---

# 21. Resumen

El contexto de NORTE está compuesto por:

```text
ACTORES
├── Cliente
└── Administrador

CANALES
├── Storefront
└── WhatsApp

SISTEMA
├── Next.js
│   ├── Storefront
│   └── Admin Panel
│
└── Django + DRF
    ├── Catalog
    ├── Inventory
    ├── Orders
    ├── Payments
    ├── Shipping
    ├── Returns
    ├── Complaints
    ├── Users
    └── Notifications

INFRAESTRUCTURA
├── Vercel
├── Railway
└── Neon (PostgreSQL)

SERVICIOS EXTERNOS
├── Cloudinary
├── Payment Provider
├── Shipping Provider
└── Email Provider
```

El principio fundamental del contexto es:

> NORTE controla la experiencia de comercio, las reglas de negocio y la información operacional, mientras delega capacidades especializadas como pagos, logística, correo y almacenamiento multimedia a proveedores externos mediante integraciones desacopladas.
