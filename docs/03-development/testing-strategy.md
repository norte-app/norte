# NORTE — Testing Strategy

## 1. Propósito

Este documento define la estrategia de pruebas de NORTE.

El objetivo es establecer:

- Qué tipos de pruebas utilizará el proyecto.
- Qué debe probar cada capa.
- Qué pruebas son obligatorias.
- Qué pruebas deben ejecutarse localmente.
- Qué pruebas deben ejecutarse en CI.
- Qué flujos requieren pruebas de integración o E2E.
- Cómo QA y desarrollo colaboran.
- Qué condiciones deben cumplirse antes de llegar a staging y producción.

La estrategia busca equilibrar cobertura, velocidad y mantenibilidad.

---

# 2. Principios

NORTE seguirá estos principios:

### 2.1. Probar comportamiento, no implementación

Las pruebas deben validar qué hace el sistema, no depender innecesariamente de cómo está implementado internamente.

### 2.2. Pirámide de testing

Se priorizará:

```text
             E2E
            /   \
        Integration
       /           \
      /     Unit    \
     /_______________\
```

La mayor cantidad de pruebas deberá estar en unitarias y de integración.

Las pruebas E2E serán más selectivas y estarán enfocadas en flujos críticos.

### 2.3. Automatización primero

Los escenarios repetibles deberán automatizarse cuando el costo de mantenimiento sea razonable.

### 2.4. Tests deterministas

Una prueba no debe depender de:

- Hora real.
- Orden de ejecución.
- Servicios externos inestables.
- Datos residuales.
- Estado global compartido.

### 2.5. Fallar rápido

Los problemas básicos deberán detectarse lo antes posible:

```text
Developer
   ↓
Local Tests
   ↓
Pull Request
   ↓
CI
   ↓
Staging
```

---

# 3. Niveles de pruebas

NORTE utilizará cuatro niveles principales:

```text
1. Unit Tests
2. Integration Tests
3. API / Contract Tests
4. End-to-End Tests
```

QA podrá complementar estos niveles con pruebas manuales exploratorias y de regresión.

---

# 4. Unit Tests

Las pruebas unitarias validan unidades pequeñas de comportamiento.

Ejemplos backend:

```text
calculate_order_total()
validate_stock()
calculate_shipping()
validate_discount()
```

Ejemplos frontend:

```text
ProductCard
CartItem
PriceFormatter
CheckoutValidator
```

Las pruebas unitarias deben ser:

- Rápidas.
- Aisladas.
- Deterministas.
- Fáciles de entender.

---

# 5. Backend Unit Tests

El backend deberá tener pruebas unitarias para reglas de negocio importantes.

Prioridad:

```text
Order Services
Inventory Services
Payment Services
Validation
Pricing
Domain logic
Utilities
```

Ejemplo conceptual:

```python
def test_should_reject_order_when_stock_is_insufficient():
    ...
```

---

# 6. Frontend Unit Tests

El frontend deberá probar especialmente:

- Componentes con lógica.
- Hooks propios.
- Utilidades.
- Validaciones.
- Transformaciones de datos.
- Estados importantes.

No es necesario probar trivialmente cada componente visual sin comportamiento.

---

# 7. Integration Tests

Las pruebas de integración validan la interacción entre componentes reales.

Ejemplos:

```text
Service
   ↓
Django ORM
   ↓
PostgreSQL
```

o:

```text
API
   ↓
Serializer
   ↓
Service
   ↓
Database
```

Estas pruebas son especialmente importantes para backend.

---

# 8. API Tests

Cada endpoint crítico deberá contar con pruebas.

Se deberán validar:

- Status code.
- Request.
- Response.
- Validaciones.
- Permisos.
- Errores.
- Persistencia.
- Casos límite.

Ejemplo:

```text
POST /api/v1/orders/
```

Debe probar:

```text
Valid request
Invalid product
Invalid variant
Invalid quantity
Insufficient stock
Invalid customer data
```

---

# 9. Contract Testing

Cuando sea necesario, se deberán validar los contratos entre:

```text
Next.js
   ↕
Django API
```

Especialmente para endpoints críticos.

El objetivo es evitar que un cambio en backend rompa silenciosamente el frontend.

Los contratos podrán documentarse mediante OpenAPI y validarse automáticamente cuando sea conveniente.

---

# 10. End-to-End Tests

Las pruebas E2E simularán el comportamiento de un usuario real.

No se deberá intentar cubrir toda la aplicación mediante E2E.

Se priorizarán flujos críticos.

---

# 11. Flujo E2E principal

El flujo más importante será:

```text
Cliente
   ↓
Home
   ↓
Product
   ↓
Select Variant
   ↓
Add to Cart
   ↓
Checkout
   ↓
Enter Data
   ↓
Create Order
   ↓
Payment
   ↓
Confirmation
```

La implementación concreta dependerá del proveedor de pagos seleccionado.

---

# 12. E2E de carrito

Se deberá validar:

```text
Agregar producto
   ↓
Modificar cantidad
   ↓
Eliminar producto
   ↓
Persistir carrito
   ↓
Ir a checkout
```

También:

```text
Producto sin stock
Producto con variante
Cantidad inválida
```

---

# 13. E2E de checkout

Casos mínimos:

### Caso exitoso

```text
Valid Cart
   ↓
Valid Customer Data
   ↓
Order Created
   ↓
Payment Started
```

### Caso inválido

```text
Invalid Data
   ↓
Validation Error
   ↓
Order NOT Created
```

### Precio modificado

```text
Cart Price
     ↓
Backend Current Price
     ↓
Difference detected
     ↓
Checkout recalculated
```

---

# 14. E2E de pago

Cuando el proveedor esté seleccionado, deberán existir pruebas para:

```text
Payment Approved
Payment Rejected
Payment Cancelled
Payment Pending
Payment Timeout
Duplicate Webhook
Invalid Webhook
```

No se deberán realizar pagos reales durante las pruebas automatizadas.

Se utilizarán sandbox/test environments del proveedor.

---

# 15. Webhook Tests

Los webhooks son críticos.

Se deberán probar:

```text
Valid Signature
Invalid Signature
Valid Event
Unknown Event
Duplicate Event
Malformed Payload
Delayed Event
```

Ejemplo:

```text
Webhook Event ID = abc123

First request
   ↓
Process

Second request
   ↓
Detect duplicate
   ↓
No duplicated business effect
```

---

# 16. Inventario

El inventario requiere pruebas específicas.

## Caso normal

```text
Stock = 10
Quantity = 2

Result:
Stock = 8
```

## Stock insuficiente

```text
Stock = 1
Quantity = 2

Result:
Order rejected
Stock remains 1
```

## Concurrencia

```text
Stock = 1

Client A → Buy 1
Client B → Buy 1

Expected:

Client A → Success
Client B → Failure

Final stock = 0
```

Nunca:

```text
Final stock = -1
```

---

# 17. Pruebas de concurrencia

Las operaciones críticas deberán probarse bajo concurrencia cuando sea técnicamente viable.

Especialmente:

- Inventario.
- Confirmación de pagos.
- Webhooks.
- Operaciones idempotentes.

El objetivo es demostrar que las transacciones mantienen la consistencia.

---

# 18. Orders

Se deberán probar los principales estados.

Ejemplo:

```text
PENDING_PAYMENT
CONFIRMED
CANCELLED
FAILED
SHIPPED
DELIVERED
```

Los nombres definitivos dependerán del diseño del dominio.

Se deberá validar que las transiciones inválidas sean rechazadas.

Ejemplo:

```text
DELIVERED
   ↓
PENDING_PAYMENT
```

debería ser imposible.

---

# 19. Guest Order Access

El cliente podrá consultar una orden mediante un mecanismo seguro.

Pruebas:

```text
Valid Token
   ↓
Order returned
```

```text
Invalid Token
   ↓
Unauthorized / Not Found
```

```text
Expired Token
   ↓
Unauthorized / Not Found
```

El token nunca deberá permitir acceder a información administrativa.

---

# 20. Authentication Tests

Para administración:

```text
Valid Credentials
Invalid Credentials
Inactive User
Expired Session
Logout
Password Reset
Invalid Reset Token
Expired Reset Token
```

Cuando se implemente 2FA:

```text
Valid 2FA
Invalid 2FA
Expired 2FA
Replay Attempt
```

---

# 21. Authorization Tests

Se deberá verificar que endpoints administrativos no puedan utilizarse sin autorización.

Ejemplo:

```text
Unauthenticated
     ↓
401
```

```text
Authenticated but unauthorized
     ↓
403
```

El frontend no será considerado mecanismo de autorización.

---

# 22. Database Tests

Las pruebas deberán validar también:

- Constraints.
- Unique fields.
- Foreign keys.
- Relaciones.
- Estados.
- Integridad de datos.

Las reglas críticas no deberán depender exclusivamente de validaciones del frontend.

---

# 23. Migration Tests

Las migrations deberán probarse en entornos similares a staging.

Antes de una migración riesgosa:

```text
Backup / Recovery Plan
        ↓
Apply Migration
        ↓
Run Tests
        ↓
Validate Data
```

Las migraciones destructivas requieren revisión especial.

---

# 24. Cloudinary Tests

Las pruebas automatizadas no deberán depender permanentemente del servicio real.

Para la mayoría de tests:

```text
Application
   ↓
Mock / Fake
   ↓
Cloudinary
```

La integración real deberá validarse en un conjunto reducido de pruebas de integración.

Casos:

```text
Upload success
Upload failure
Invalid asset
Delete / replace
```

---

# 25. Payment Provider Tests

Se utilizará el entorno sandbox del proveedor.

Nunca utilizar credenciales productivas en CI o tests.

Debe existir separación:

```text
Development
Staging
Production
```

---

# 26. Shipping Provider Tests

Cuando se seleccione el proveedor:

```text
Create Shipment
Get Tracking
Update Status
Provider Error
Timeout
Duplicate Event
```

Los tests deberán evitar crear envíos reales.

Se utilizarán sandbox, mocks o adapters de prueba.

---

# 27. Email Tests

No se deberán enviar correos reales durante tests automatizados.

Se podrá utilizar:

```text
Fake Email Provider
```

para validar:

```text
Email generated
Recipient
Subject
Template
Required data
```

---

# 28. Frontend E2E y Backend

Las pruebas E2E deberán interactuar con el sistema de forma similar a un usuario real:

```text
Browser
   ↓
Next.js
   ↓
Django API
   ↓
Test Database
```

No se deberán reemplazar todos los componentes backend por mocks en E2E.

El objetivo de E2E es validar integración real del sistema.

---

# 29. Test Data

Los tests deberán utilizar datos controlados.

Ejemplo:

```text
Product Factory
User Factory
Order Factory
Variant Factory
Payment Factory
```

Los datos deberán ser fáciles de crear y eliminar.

---

# 30. Factories / Fixtures

Se recomienda utilizar factories o fixtures para reducir duplicación.

Ejemplo conceptual:

```python
product = ProductFactory(
    price=50000,
    stock=10
)
```

Evitar crear manualmente grandes estructuras de datos en cada test.

---

# 31. Test Environment

El entorno de pruebas deberá estar separado de:

```text
Development
Staging
Production
```

Nunca ejecutar tests destructivos contra producción.

---

# 32. Test Database

Los tests de backend deberán utilizar una base de datos de pruebas.

Conceptualmente:

```text
Tests
  ↓
Test PostgreSQL
```

No utilizar la base de datos de producción.

---

# 33. Coverage

La cobertura será una métrica de referencia, no el único indicador de calidad.

No se deberá escribir código inútil únicamente para aumentar:

```text
Coverage = 100%
```

La prioridad será cubrir:

- Reglas de negocio.
- Casos críticos.
- Errores.
- Seguridad.
- Integraciones.

Se podrá establecer progresivamente un umbral mínimo de cobertura para módulos críticos.

---

# 34. Qué debe bloquear un PR

El CI deberá bloquear el merge cuando:

```text
Lint fails
Type check fails
Required tests fail
Build fails
Security check critical fails
```

No se deberá fusionar un PR simplemente porque "funciona en local".

---

# 35. CI Testing Pipeline

Pipeline conceptual:

```text
Pull Request
      ↓
Install
      ↓
Lint
      ↓
Type Check
      ↓
Unit Tests
      ↓
Integration Tests
      ↓
Build
      ↓
Security Checks
      ↓
PR Ready
```

Los tests más pesados podrán ejecutarse en etapas posteriores cuando sea necesario optimizar tiempos.

---

# 36. Test Parallelization

Turborepo deberá utilizarse para ejecutar tareas de forma eficiente cuando las dependencias lo permitan.

Conceptualmente:

```text
turbo test

       ┌── web tests
       │
       ├── api tests
       │
       └── packages tests
```

Las tareas independientes deberán poder ejecutarse en paralelo.

---

# 37. QA Manual

QA deberá realizar pruebas exploratorias además de las automatizadas.

Especialmente antes de releases:

```text
Checkout
Payment
Inventory
Orders
Admin
Responsive UI
Error states
```

Las pruebas manuales no reemplazan los tests automatizados.

---

# 38. Regression Testing

Cada bug importante deberá evaluarse para determinar si necesita un test automatizado.

Ejemplo:

```text
Bug encontrado
      ↓
Fix
      ↓
Regression Test
      ↓
CI
```

Esto evita que el mismo problema reaparezca.

---

# 39. Bug Lifecycle

Flujo recomendado:

```text
Detected
   ↓
Reported
   ↓
Triaged
   ↓
Assigned
   ↓
Fixed
   ↓
Tested
   ↓
Verified
   ↓
Closed
```

Si el bug vuelve a aparecer:

```text
Reopened
```

---

# 40. Severidad

Se recomienda clasificar defectos:

```text
Critical
High
Medium
Low
```

## Critical

Impide operaciones esenciales o compromete seguridad/datos.

Ejemplos:

```text
Payment duplication
Data loss
Authentication bypass
Inventory corruption
```

## High

Funcionalidad importante inutilizable.

## Medium

Problema funcional con workaround.

## Low

Problema menor de UX, contenido o presentación.

---

# 41. Smoke Tests

Después de un deployment se deberá ejecutar un conjunto pequeño de pruebas críticas.

Ejemplo:

```text
Health Check
   ↓
Homepage
   ↓
Product
   ↓
API
   ↓
Admin Login
```

En staging se podrá ampliar:

```text
Product
Cart
Checkout
Order
Admin
```

---

# 42. Production Verification

Después de un deployment a producción:

```text
Deploy
   ↓
Health Check
   ↓
Smoke Tests
   ↓
Monitor
```

Si falla una funcionalidad crítica:

```text
Investigate
   ↓
Rollback / Hotfix
```

---

# 43. Flujos críticos de NORTE

Estos flujos tendrán máxima prioridad de cobertura:

```text
1. Admin Login
2. Product Catalog
3. Product Variant Selection
4. Cart
5. Guest Checkout
6. Order Creation
7. Payment
8. Payment Webhook
9. Inventory Update
10. Order Confirmation
11. Shipping
12. Guest Order Tracking
13. Returns
14. Password Recovery
```

---

# 44. Definition of Testable

Una historia o tarea deberá poder responder:

```text
¿Qué comportamiento debe funcionar?
¿Qué casos válidos existen?
¿Qué casos inválidos existen?
¿Qué errores deben manejarse?
¿Cómo se verificará?
```

Si no puede responderse, el requisito probablemente necesita refinement.

---

# 45. Responsabilidades

## Developer

Responsable de:

- Unit tests.
- Integration tests de su área.
- Corrección de fallos.
- Mantener tests actualizados.

## QA

Responsable de:

- Estrategia funcional.
- Exploratory testing.
- Regression.
- Validación en staging.
- Reporte y seguimiento de bugs.

## DevOps

Responsable de:

- Pipeline de testing.
- Ambientes.
- Ejecución de CI.
- Reportes de pipeline.
- Infraestructura necesaria.

## Scrum Master

Responsable de facilitar que:

- Los defectos sean visibles.
- El equipo respete Definition of Done.
- Los bloqueos se gestionen.

---

# 46. Qué no hacer

No:

```text
❌ Ignorar tests fallidos
❌ Comentar tests para hacer pasar CI
❌ Usar producción para probar
❌ Depender de datos manuales
❌ Crear E2E para cada pequeño detalle
❌ Medir calidad solamente por coverage
❌ Ignorar casos de error
❌ Confiar solamente en pruebas manuales
```

---

# 47. Estrategia resumida

```text
                    NORTE TESTING
                         │
             ┌───────────┼───────────┐
             │           │           │
             ▼           ▼           ▼
           Unit     Integration      E2E
             │           │           │
             ▼           ▼           ▼
          Services      API       Critical flows
          Components    DB        Checkout
          Utilities     Auth      Payment
                                  Inventory
                                      │
                                      ▼
                                     QA
                                      │
                                      ▼
                                   Staging
                                      │
                                      ▼
                                  Production
```

---

# 48. Regla final

> Una prueba debe proteger una decisión importante del sistema.

En NORTE, las decisiones que más deben protegerse mediante tests son:

```text
Dinero
Inventario
Órdenes
Autorización
Datos
Integraciones
```

La cobertura se construirá progresivamente, priorizando primero los riesgos de negocio y no simplemente el número de líneas cubiertas.
