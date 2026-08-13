# NORTE — Project Overview

## 1. Descripción del proyecto

NORTE es una plataforma de comercio electrónico orientada a la venta de ropa y accesorios de diseño propio, complementada con una curaduría de marcas afines.

La plataforma busca ofrecer una experiencia de compra directa, sencilla y coherente con la identidad de la marca, permitiendo a los clientes explorar el catálogo, seleccionar productos y variantes, realizar compras como invitados y completar el pago mediante una pasarela de pagos.

Además del storefront público, NORTE contará con un panel administrativo desde el cual el administrador podrá gestionar la operación comercial de la tienda.

---

## 2. Contexto de negocio

NORTE está dirigida principalmente a personas entre 20 y 40 años que valoran:

- El diseño local.
- La calidad por encima del volumen.
- La identidad de marca.
- La cercanía con la comunidad.
- Una experiencia de compra directa y sencilla.

La propuesta comercial combina:

- Productos de diseño propio.
- Ropa y accesorios.
- Curaduría de marcas afines.
- Una identidad de marca fuerte.
- Comunicación cercana con la comunidad.

La marca utilizará su propio e-commerce como canal principal de venta digital.

---

## 3. Mercado objetivo

### País

Argentina.

### Cobertura comercial

La plataforma estará orientada inicialmente y exclusivamente al mercado argentino.

No se contempla venta internacional dentro del alcance inicial del proyecto.

### Moneda

Todas las operaciones comerciales de la plataforma estarán expresadas en:

**Peso argentino (ARS).**

La implementación deberá considerar que precios, pagos, órdenes, devoluciones y reportes comerciales estarán asociados a esta moneda.

---

## 4. Objetivo del proyecto

El objetivo principal es desarrollar una plataforma de comercio electrónico propia que permita digitalizar y centralizar el proceso de venta y la gestión operativa de NORTE.

La plataforma deberá permitir:

- Mostrar el catálogo de productos.
- Gestionar categorías.
- Gestionar productos y variantes.
- Gestionar inventario.
- Permitir compras como invitado.
- Procesar pagos mediante una pasarela externa.
- Registrar y administrar órdenes.
- Gestionar envíos mediante un proveedor externo.
- Gestionar devoluciones.
- Gestionar quejas y solicitudes de clientes.
- Centralizar la operación administrativa mediante un panel de administración.

El sistema deberá proporcionar una base tecnológica mantenible y preparada para evolucionar conforme crezca la operación de NORTE.

---

## 5. Componentes principales

La plataforma estará compuesta inicialmente por dos interfaces principales y una API central.

```text
                         NORTE
                           │
             ┌─────────────┴─────────────┐
             │                           │
             ▼                           ▼
        Storefront                 Admin Panel
          Cliente                  Administrador
             │                           │
             └─────────────┬─────────────┘
                           │
                           ▼
                    Backend API
                    Django + DRF
                           │
                           ▼
                      PostgreSQL
```

### 5.1 Storefront

Interfaz pública utilizada por los clientes.

Será responsable de:

- Presentar la marca.
- Mostrar categorías.
- Mostrar productos.
- Mostrar variantes.
- Gestionar el carrito.
- Gestionar el checkout.
- Recopilar los datos necesarios para la compra.
- Iniciar el proceso de pago.
- Mostrar el resultado de la compra.

### 5.2 Panel administrativo

Interfaz privada utilizada por el administrador de NORTE.

Permitirá gestionar:

- Productos.
- Categorías.
- Variantes.
- Inventario.
- Órdenes.
- Pagos.
- Envíos.
- Devoluciones.
- Quejas y solicitudes.

Inicialmente existirá un único rol administrativo:

**Administrador.**

No se contempla un sistema de múltiples roles administrativos dentro del alcance inicial.

### 5.3 Backend API

El backend será responsable de centralizar la lógica de negocio y proporcionar los servicios utilizados por el storefront y el panel administrativo.

Será desarrollado utilizando:

- Python.
- Django.
- Django REST Framework.

El backend será responsable, entre otros aspectos, de:

- Catálogo.
- Inventario.
- Órdenes.
- Pagos.
- Envíos.
- Devoluciones.
- Quejas.
- Autenticación administrativa.
- Autorización.
- Persistencia.
- Integraciones externas.

---

## 6. Proceso de compra

El proceso principal de compra será:

```text
Cliente
   │
   ▼
Explora tienda
   │
   ▼
Selecciona producto
   │
   ▼
Selecciona variante
   │
   ▼
Agrega al carrito
   │
   ▼
Checkout
   │
   ▼
Ingresa datos
   │
   ▼
Inicia pago
   │
   ▼
Pasarela de pago
   │
   ▼
Confirmación del pago
   │
   ▼
Registro de la orden
   │
   ▼
Gestión del envío
```

Las compras se realizarán como invitado.

No será obligatorio crear una cuenta de usuario para completar una compra.

La confirmación definitiva de un pago deberá realizarse utilizando los mecanismos de validación proporcionados por la pasarela de pagos y no depender únicamente de la respuesta recibida por el cliente.

---

## 7. Catálogo

El catálogo deberá soportar:

- Productos.
- Categorías.
- Marcas.
- Imágenes.
- Precios.
- Descripciones.
- Variantes.
- Tallas.
- Colores.
- SKU.
- Disponibilidad.

Los productos podrán tener múltiples variantes.

Ejemplo:

```text
Camiseta NORTE
│
├── Negra / S
├── Negra / M
├── Negra / L
├── Blanca / S
├── Blanca / M
└── Blanca / L
```

Las variantes deberán poder mantener información específica, especialmente relacionada con inventario.

---

## 8. Inventario

NORTE contará con gestión de inventario.

El inventario deberá estar asociado al nivel de variante del producto cuando corresponda.

Ejemplo:

```text
Producto
   │
   └── Variantes
       │
       ├── Negra / S → Stock
       ├── Negra / M → Stock
       ├── Negra / L → Stock
       └── Blanca / M → Stock
```

La arquitectura deberá contemplar mecanismos para evitar inconsistencias de inventario cuando múltiples clientes intenten adquirir simultáneamente una misma variante.

La estrategia específica de reserva, actualización y liberación de stock será definida durante el diseño técnico.

---

## 9. Órdenes

Cada compra completada generará una orden.

Una orden deberá conservar la información necesaria para representar la transacción, incluyendo:

- Cliente.
- Información de contacto.
- Dirección de envío.
- Productos adquiridos.
- Variantes.
- Cantidades.
- Precios.
- Subtotal.
- Costos adicionales aplicables.
- Total.
- Moneda.
- Estado de la orden.
- Información de pago.
- Información de envío.
- Fechas relevantes.

La orden deberá conservar un registro consistente de la operación realizada, incluso si posteriormente cambia el precio del producto o su disponibilidad en el catálogo.

---

## 10. Pagos

Los pagos serán procesados mediante una pasarela de pagos externa.

El sistema deberá:

- Crear la operación de pago.
- Asociar el pago con la orden correspondiente.
- Registrar el estado del pago.
- Validar la confirmación del pago.
- Manejar pagos rechazados o fallidos.
- Permitir gestionar reembolsos cuando corresponda.

La integración específica con la pasarela será definida posteriormente.

---

## 11. Envíos

Los pedidos serán enviados mediante una empresa de logística externa.

El sistema deberá permitir gestionar información relacionada con el envío, incluyendo cuando corresponda:

- Proveedor.
- Número de seguimiento.
- Estado.
- Fecha de despacho.
- Fecha de entrega.
- Información de seguimiento.

La integración con el proveedor de envíos podrá realizarse mediante API o mediante gestión administrativa, dependiendo de las capacidades del proveedor seleccionado.

---

## 12. Devoluciones

El sistema deberá permitir gestionar solicitudes de devolución asociadas a órdenes.

Una devolución podrá contener:

- Orden relacionada.
- Productos involucrados.
- Motivo.
- Estado.
- Información adicional.
- Resolución.
- Información relacionada con el reembolso cuando corresponda.

El flujo específico y los estados definitivos serán definidos durante el diseño funcional.

---

## 13. Quejas y solicitudes

El sistema contará con un módulo administrativo para gestionar quejas y solicitudes de clientes.

Las solicitudes podrán estar relacionadas con una orden cuando corresponda.

El administrador deberá poder:

- Consultar solicitudes.
- Revisar información.
- Asociarlas a una orden.
- Actualizar su estado.
- Registrar una resolución.

---

## 14. Administración

El sistema contará inicialmente con un único rol administrativo:

```text
Administrador
```

El administrador tendrá acceso a las funciones necesarias para gestionar la operación de NORTE.

Entre ellas:

```text
Administrador
│
├── Catálogo
│   ├── Productos
│   ├── Categorías
│   ├── Variantes
│   └── Marcas
│
├── Inventario
├── Órdenes
├── Pagos
├── Envíos
├── Devoluciones
└── Quejas / Solicitudes
```

La autorización será responsabilidad del backend.

El frontend no será considerado un mecanismo de seguridad.

---

## 15. Alcance inicial del MVP

El MVP contempla las siguientes capacidades:

### Storefront

- [ ] Página principal.
- [ ] Catálogo.
- [ ] Categorías.
- [ ] Detalle de producto.
- [ ] Variantes.
- [ ] Carrito.
- [ ] Checkout.
- [ ] Compra como invitado.
- [ ] Integración con pasarela de pagos.
- [ ] Confirmación de compra.

### Administración

- [ ] Autenticación administrativa.
- [ ] Gestión de productos.
- [ ] Gestión de categorías.
- [ ] Gestión de variantes.
- [ ] Gestión de inventario.
- [ ] Gestión de órdenes.
- [ ] Gestión de pagos.
- [ ] Gestión de envíos.
- [ ] Gestión de devoluciones.
- [ ] Gestión de quejas y solicitudes.

### Integraciones

- [ ] Pasarela de pagos.
- [ ] Proveedor de envíos.
- [ ] Servicio de almacenamiento de imágenes.
- [ ] Servicio de correo/notificaciones.

Las integraciones específicas serán definidas durante la etapa de diseño técnico.

---

## 16. Alcance geográfico

El sistema estará diseñado inicialmente para operar dentro de Argentina.

No se contempla internacionalización comercial dentro del MVP.

Sin embargo, las decisiones técnicas deberán evitar bloquear innecesariamente una futura expansión internacional.

---

## 17. Principios del producto

El desarrollo de NORTE deberá mantener los siguientes principios:

### Experiencia de compra directa

El cliente debe poder encontrar un producto y completar su compra sin pasos innecesarios.

### Calidad sobre volumen

La plataforma debe priorizar una experiencia sólida y mantenible sobre la incorporación innecesaria de funcionalidades.

### Identidad de marca

La experiencia digital debe respetar y reforzar la identidad visual y conceptual de NORTE.

### Cercanía

La plataforma debe facilitar la comunicación y atención al cliente.

### Escalabilidad pragmática

La arquitectura deberá permitir crecimiento, evitando introducir complejidad técnica que no esté justificada por las necesidades actuales.

---

## 18. Estado actual del proyecto

El proyecto se encuentra en una etapa inicial de planificación.

Actualmente:

- No existe implementación funcional.
- No existe infraestructura de producción.
- No existe diseño visual definitivo.
- No existe una pasarela de pagos seleccionada.
- No existe un proveedor de envíos seleccionado.
- No existe un proveedor definitivo para almacenamiento de imágenes.
- No existe un proveedor definitivo de correo/notificaciones.

Las decisiones pendientes serán documentadas conforme sean tomadas.

---

## 19. Stack tecnológico inicial

El stack definido actualmente es:

| Área              | Tecnología            |
| ----------------- | --------------------- |
| Monorepo          | Turborepo             |
| Package Manager   | pnpm                  |
| Frontend          | Next.js               |
| Lenguaje frontend | TypeScript            |
| Backend           | Django                |
| API               | Django REST Framework |
| Base de datos     | PostgreSQL 16 / Neon  |
| Moneda            | ARS                   |
| Mercado           | Argentina             |

Hosting definido: Vercel (frontend), Railway (Django), Neon (PostgreSQL). CI/CD está definido. Pagos, envíos y correo siguen pendientes.

---

## 20. Estado de las decisiones

### Confirmado

- [x] Marca: NORTE.
- [x] Mercado: Argentina.
- [x] Moneda: Peso argentino (ARS).
- [x] Modelo: E-commerce.
- [x] Frontend: Next.js.
- [x] Backend: Django + DRF.
- [x] Base de datos: PostgreSQL 16.
- [x] Postgres gestionado: Neon.
- [x] Monorepo: Turborepo.
- [x] Package manager: pnpm.
- [x] Compra como invitado.
- [x] Pasarela de pagos.
- [x] Proveedor externo de envíos.
- [x] Inventario.
- [x] Variantes de productos.
- [x] Panel administrativo.
- [x] Rol administrativo inicial único.
- [x] Gestión de devoluciones.
- [x] Gestión de quejas y solicitudes.

### Pendiente

- [ ] Pasarela de pagos.
- [ ] Proveedor de envíos.
- [ ] Almacenamiento de imágenes.
- [ ] Servicio de correo.
- [x] Hosting: Vercel (web) + Railway (API) + Neon (Postgres).
- [ ] Infraestructura de producción (cuentas y deploy reales).
- [x] Estrategia de CI/CD.
- [ ] Estrategia de autenticación administrativa.
- [ ] Diseño visual.
- [ ] Estados definitivos de órdenes.
- [ ] Estados definitivos de pagos.
- [ ] Estados definitivos de envíos.
- [ ] Estados definitivos de devoluciones.
- [ ] Estrategia definitiva de inventario y reservas.
