# NORTE — Project Objectives

## 1. Propósito

Este documento define los objetivos principales del proyecto NORTE.

Los objetivos se dividen en:

- Objetivos de negocio.
- Objetivos de producto.
- Objetivos funcionales.
- Objetivos técnicos.
- Objetivos de DevOps.
- Objetivos de calidad y seguridad.

El propósito es establecer una referencia común para las decisiones de diseño, desarrollo, infraestructura y evolución del proyecto.

---

# 2. Objetivos de negocio

## 2.1. Digitalizar el canal de ventas

Construir un canal de comercio electrónico propio que permita a NORTE vender sus productos directamente a clientes dentro de Argentina.

El sistema deberá reducir la dependencia de procesos manuales y centralizar la operación comercial.

---

## 2.2. Centralizar la operación comercial

Proporcionar un panel administrativo desde el cual el administrador pueda gestionar las principales operaciones de la tienda.

Esto incluye:

- Catálogo.
- Categorías.
- Variantes.
- Inventario.
- Órdenes.
- Pagos.
- Envíos.
- Devoluciones.
- Quejas y solicitudes.

---

## 2.3. Mejorar la experiencia de compra

Permitir que los clientes puedan descubrir productos y completar una compra de manera sencilla y directa.

El proceso deberá minimizar pasos innecesarios y proporcionar información clara durante todo el proceso.

---

## 2.4. Fortalecer el canal digital propio

El sistema deberá permitir que NORTE tenga control sobre su experiencia de venta digital, evitando depender exclusivamente de plataformas externas de comercio electrónico.

Las integraciones externas se utilizarán como servicios especializados cuando aporten valor, por ejemplo:

- Procesamiento de pagos.
- Logística.
- Almacenamiento.
- Comunicación.

---

## 2.5. Reducir procesos manuales

La plataforma deberá disminuir la necesidad de gestionar manualmente:

- Pedidos.
- Inventario.
- Estados de pago.
- Información de envío.
- Devoluciones.
- Solicitudes de clientes.

---

# 3. Objetivos de producto

## 3.1. Crear una experiencia de compra coherente con NORTE

El storefront deberá reflejar la identidad de la marca y proporcionar una experiencia visual y funcional acorde con su posicionamiento.

La tecnología deberá estar al servicio de la experiencia de usuario y no al contrario.

---

## 3.2. Permitir compras como invitado

Los clientes deberán poder completar una compra sin crear una cuenta.

Esto reduce la fricción durante el checkout y simplifica el proceso inicial de compra.

---

## 3.3. Proporcionar información clara del producto

Cada producto deberá permitir mostrar información suficiente para que el cliente pueda tomar una decisión de compra.

Como mínimo:

- Nombre.
- Descripción.
- Precio.
- Imágenes.
- Categoría.
- Variantes.
- Disponibilidad.

---

## 3.4. Gestionar variantes correctamente

La plataforma deberá permitir productos con diferentes combinaciones de atributos.

Ejemplo:

```text
Producto
│
├── Negro / S
├── Negro / M
├── Negro / L
├── Blanco / S
├── Blanco / M
└── Blanco / L
```

Cada variante deberá poder mantener su propia información de inventario.

---

## 3.5. Proporcionar seguimiento de la operación

El administrador deberá poder conocer el estado de una orden desde su creación hasta su finalización.

El sistema deberá permitir posteriormente representar estados como:

```text
Orden
  ↓
Pago
  ↓
Preparación
  ↓
Envío
  ↓
Entrega
```

Los estados definitivos serán establecidos durante el diseño funcional.

---

# 4. Objetivos funcionales

## 4.1. Catálogo

El sistema deberá permitir:

- Crear productos.
- Editar productos.
- Desactivar productos.
- Gestionar categorías.
- Gestionar marcas.
- Gestionar variantes.
- Gestionar imágenes.
- Gestionar precios.
- Gestionar disponibilidad.

---

## 4.2. Carrito

El cliente deberá poder:

- Agregar productos.
- Seleccionar variantes.
- Modificar cantidades.
- Eliminar productos.
- Consultar subtotal.
- Continuar al checkout.

---

## 4.3. Checkout

El checkout deberá permitir recopilar la información necesaria para procesar una compra.

Como mínimo:

- Datos de contacto.
- Información del destinatario.
- Dirección.
- Ciudad.
- Provincia.
- Información requerida por el proveedor de envío.

Los campos definitivos serán determinados durante el diseño del checkout.

---

## 4.4. Pagos

El sistema deberá integrarse con una pasarela de pagos externa.

Deberá permitir:

- Iniciar pagos.
- Asociar pagos con órdenes.
- Registrar estados.
- Confirmar pagos.
- Gestionar pagos fallidos.
- Gestionar reembolsos cuando corresponda.

---

## 4.5. Inventario

El sistema deberá mantener información actualizada sobre la disponibilidad de productos.

La gestión deberá contemplar:

- Stock disponible.
- Actualización de stock.
- Reserva de stock cuando corresponda.
- Liberación de stock.
- Descuento de stock por ventas.
- Prevención de sobreventa.

La estrategia definitiva será definida durante el diseño técnico.

---

## 4.6. Órdenes

El sistema deberá registrar cada compra como una orden.

La orden deberá conservar la información necesaria para representar la operación realizada.

Esto incluye:

- Productos.
- Variantes.
- Cantidades.
- Precios.
- Datos del cliente.
- Datos de envío.
- Estado.
- Información de pago.
- Fechas.
- Total.
- Moneda.

---

## 4.7. Envíos

El sistema deberá permitir gestionar la información relacionada con el envío.

Debe ser posible asociar una orden con:

- Proveedor de envío.
- Número de seguimiento.
- Estado.
- Fecha de despacho.
- Información de entrega.

---

## 4.8. Devoluciones

El sistema deberá permitir al administrador gestionar solicitudes de devolución.

Deberá poder:

- Consultar solicitudes.
- Identificar la orden relacionada.
- Identificar productos involucrados.
- Registrar motivos.
- Cambiar estados.
- Registrar resolución.
- Gestionar información de reembolso.

---

## 4.9. Quejas y solicitudes

El sistema deberá proporcionar una herramienta para gestionar solicitudes y quejas de clientes.

Deberá permitir:

- Registrar solicitudes.
- Asociarlas a órdenes cuando corresponda.
- Consultarlas.
- Cambiar estados.
- Registrar respuestas o resoluciones.

---

# 5. Objetivos técnicos

## 5.1. Mantener una arquitectura modular

La solución deberá separar claramente las responsabilidades entre:

```text
Storefront
    ↓
API
    ↓
Dominio / lógica de negocio
    ↓
Persistencia
```

El objetivo es evitar que la lógica de negocio quede acoplada directamente a las interfaces.

---

## 5.2. Utilizar un monorepo

El proyecto utilizará un monorepo administrado mediante:

- pnpm.
- Turborepo.

El monorepo deberá centralizar:

- Aplicaciones.
- Configuraciones compartidas.
- Herramientas.
- Documentación.
- Automatizaciones.

---

## 5.3. Mantener separación entre frontend y backend

El frontend será desarrollado con:

```text
Next.js + TypeScript
```

El backend será desarrollado con:

```text
Django + Django REST Framework
```

La comunicación se realizará mediante APIs HTTP.

---

## 5.4. Utilizar PostgreSQL como fuente de persistencia

PostgreSQL 16 es la base de datos principal. Staging y production se hospedan en Neon. Local usa Docker.

El modelo deberá garantizar:

- Integridad referencial.
- Consistencia.
- Constraints adecuados.
- Índices apropiados.
- Migraciones controladas.

---

## 5.5. Diseñar para crecimiento sin sobreingeniería

La arquitectura deberá permitir crecimiento progresivo sin introducir infraestructura innecesaria desde el inicio.

No se adoptarán tecnologías o patrones únicamente por tendencia.

Cada componente deberá responder a una necesidad real del proyecto.

---

# 6. Objetivos de DevOps

## 6.1. Entornos reproducibles

Un desarrollador nuevo debería poder preparar el entorno de trabajo siguiendo la documentación oficial del proyecto.

El objetivo es minimizar diferencias entre:

```text
Developer
    ↓
Development
    ↓
Staging
    ↓
Production
```

---

## 6.2. Automatizar validaciones

Los cambios deberán pasar automáticamente por validaciones antes de integrarse.

Como mínimo:

```text
Install
   ↓
Lint
   ↓
Test
   ↓
Type Check
   ↓
Build
```

Estas tareas deberán formar parte del pipeline de CI.

---

## 6.3. Automatizar deployments

El proyecto deberá evolucionar hacia un proceso de despliegue automatizado.

Objetivo:

```text
Git Push
   ↓
Pull Request
   ↓
CI
   ↓
Build
   ↓
Deploy
```

El mecanismo exacto será definido durante la implementación de infraestructura.

---

## 6.4. Gestionar ambientes separados

Se deberán diferenciar al menos:

```text
Development
Staging
Production
```

Cada ambiente deberá contar con su propia configuración y credenciales.

---

## 6.5. Gestionar secretos correctamente

Los secretos no deberán almacenarse dentro del código fuente.

El sistema deberá utilizar mecanismos apropiados para gestionar:

- Credenciales.
- API Keys.
- Secret Keys.
- Database credentials.
- Tokens.
- Credenciales de servicios externos.

---

## 6.6. Facilitar rollback

Los deployments deberán diseñarse considerando la posibilidad de revertir una versión cuando una actualización provoque problemas.

El procedimiento de rollback deberá estar documentado.

---

## 6.7. Incorporar observabilidad

La infraestructura deberá evolucionar hacia mecanismos que permitan conocer:

- Estado de los servicios.
- Errores.
- Logs.
- Rendimiento.
- Disponibilidad.

La solución específica de monitoreo será definida posteriormente.

---

# 7. Objetivos de calidad

## 7.1. Mantenibilidad

El código debe ser comprensible y modificable por otros miembros del equipo.

---

## 7.2. Testabilidad

Las reglas de negocio y funcionalidades críticas deberán poder probarse automáticamente.

---

## 7.3. Consistencia

Las diferentes partes del sistema deberán seguir convenciones comunes.

Esto incluye:

- Código.
- Git.
- APIs.
- Base de datos.
- Documentación.
- Infraestructura.

---

## 7.4. Rendimiento

El sistema deberá proporcionar tiempos de respuesta adecuados para una tienda de comercio electrónico.

Se prestará especial atención a:

- Carga de imágenes.
- Consultas de catálogo.
- Consultas de inventario.
- Checkout.
- Procesamiento de órdenes.
- Integraciones externas.

No se establecerán objetivos numéricos de rendimiento hasta disponer de métricas y requisitos concretos.

---

# 8. Objetivos de seguridad

La seguridad deberá considerarse desde el diseño.

El sistema deberá proteger especialmente:

- Credenciales administrativas.
- Datos personales de clientes.
- Información de órdenes.
- Información de pagos.
- Credenciales de servicios externos.
- Datos de infraestructura.

Se deberá implementar:

- Autenticación administrativa.
- Autorización en backend.
- Validación de entradas.
- Protección de secretos.
- Manejo seguro de errores.
- Control de acceso.
- Protección de endpoints administrativos.

---

# 9. Objetivos de documentación

La documentación deberá mantenerse junto al código.

Los cambios importantes deberán actualizar la documentación correspondiente.

La documentación deberá cubrir:

```text
Negocio
   ↓
Arquitectura
   ↓
Desarrollo
   ↓
API
   ↓
Base de datos
   ↓
DevOps
   ↓
Operaciones
```

Las decisiones arquitectónicas importantes deberán registrarse mediante ADRs.

---

# 10. Criterios generales de éxito

El proyecto podrá considerarse técnicamente encaminado cuando:

- [ ] Un cliente pueda explorar el catálogo.
- [ ] Un cliente pueda seleccionar variantes.
- [ ] Un cliente pueda agregar productos al carrito.
- [ ] Un cliente pueda realizar checkout como invitado.
- [ ] El pago pueda procesarse mediante una pasarela.
- [ ] La orden quede registrada correctamente.
- [ ] El inventario se actualice de forma consistente.
- [ ] El administrador pueda gestionar el catálogo.
- [ ] El administrador pueda gestionar inventario.
- [ ] El administrador pueda gestionar órdenes.
- [ ] El administrador pueda gestionar envíos.
- [ ] El administrador pueda gestionar devoluciones.
- [ ] El administrador pueda gestionar quejas.
- [ ] El sistema pueda desplegarse mediante un proceso reproducible.
- [ ] CI valide los cambios automáticamente.
- [ ] Los secretos estén correctamente gestionados.
- [ ] Exista documentación suficiente para operar el sistema.

---

# 11. Principio rector

> Construir una plataforma de comercio electrónico sólida, mantenible y segura que permita a NORTE controlar su canal digital de ventas y operar su negocio desde una única plataforma, manteniendo la complejidad técnica proporcional a las necesidades reales del producto.
