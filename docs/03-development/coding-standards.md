# NORTE — Coding Standards

## 1. Propósito

Este documento define los estándares técnicos de código del proyecto NORTE.

Aplica principalmente a:

- Next.js.
- React.
- TypeScript.
- Django.
- Django REST Framework.
- Python.
- PostgreSQL.
- Turborepo.
- pnpm.
- Tests.
- Configuración compartida.

El objetivo es que el código desarrollado por diferentes integrantes del equipo mantenga un estilo coherente, predecible y mantenible.

---

# 2. Principios generales

El equipo seguirá:

```text
KISS
DRY
YAGNI
SOLID
Clean Code
Security by Design
```

Estos principios deberán aplicarse con criterio.

No se debe crear una abstracción únicamente porque un patrón lo permita.

La pregunta principal será:

> ¿Esta decisión hace que el sistema sea más fácil de entender, probar, mantener o evolucionar?

---

# 3. Idioma del código

Se utilizará inglés para:

- Variables.
- Funciones.
- Clases.
- Interfaces.
- Tipos.
- Componentes.
- Módulos.
- Endpoints.
- Nombres de archivos técnicos.
- Commits.
- Branches.

Ejemplo:

```ts
const productVariants = [];
```

No:

```ts
const variantesProducto = [];
```

La documentación funcional puede estar en español cuando el equipo lo determine.

---

# 4. Naming general

## Variables

Usar `camelCase`.

```ts
const productName = "Norte Jacket";
const availableStock = 10;
```

## Constantes

Para constantes globales o de módulo:

```ts
const MAX_RETRY_ATTEMPTS = 3;
const DEFAULT_PAGE_SIZE = 20;
```

## Clases

Usar `PascalCase`.

```ts
class OrderService {}
```

```python
class OrderService:
    pass
```

## Funciones

Usar `camelCase` en TypeScript:

```ts
createOrder();
calculateTotal();
validateStock();
```

En Python:

```python
create_order()
calculate_total()
validate_stock()
```

## Booleanos

Utilizar nombres que expresen claramente una condición.

```ts
isActive;
hasStock;
canCheckout;
shouldRetry;
```

En Python:

```python
is_active
has_stock
can_checkout
```

---

# 5. Nombres descriptivos

Evitar:

```ts
const data = ...
const result = ...
const x = ...
const temp = ...
```

cuando exista un nombre más preciso.

Preferir:

```ts
const orderResponse = ...
const availableProducts = ...
const paymentResult = ...
```

Las variables cortas pueden utilizarse en contextos pequeños donde sean evidentes.

---

# 6. TypeScript

El frontend deberá utilizar TypeScript de forma estricta.

Se recomienda:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

No se deberá utilizar `any` sin una razón justificada.

Evitar:

```ts
const response: any = ...
```

Preferir:

```ts
const response: ProductResponse = ...
```

Cuando un tipo realmente sea desconocido:

```ts
unknown;
```

deberá preferirse a:

```ts
any;
```

---

# 7. Interfaces y Types

Se utilizarán `type` o `interface` según el caso.

Ejemplo:

```ts
type ProductStatus = "active" | "inactive";
```

Para contratos extensibles:

```ts
interface Product {
  id: string;
  name: string;
  price: number;
}
```

No deberá existir una regla artificial que obligue a utilizar siempre uno u otro.

---

# 8. Enums en TypeScript

Para valores finitos y controlados, preferir unions cuando sean suficientes:

```ts
type OrderStatus = "pending_payment" | "confirmed" | "cancelled";
```

No crear enums para cada conjunto pequeño de valores si una union type resuelve el problema.

---

# 9. React

Los componentes deberán:

- Tener una responsabilidad clara.
- Ser fáciles de probar.
- Evitar lógica de negocio compleja.
- Evitar componentes excesivamente grandes.

Preferir:

```text
ProductCard
ProductGallery
ProductVariantSelector
AddToCartButton
```

sobre un único componente:

```text
ProductPageEverything
```

---

# 10. Componentes

Los componentes deberán organizarse por responsabilidad.

Ejemplo:

```text
components/
├── product/
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx
│   └── ProductVariantSelector.tsx
│
├── cart/
│   ├── CartItem.tsx
│   └── CartSummary.tsx
│
└── checkout/
    ├── CheckoutForm.tsx
    └── OrderSummary.tsx
```

La estructura definitiva podrá evolucionar según el tamaño de cada dominio.

---

# 11. Componentes Server / Client

En Next.js se deberá preferir Server Components cuando no sea necesaria interactividad del navegador.

Usar Client Components cuando se necesite:

- Estado local.
- Eventos del navegador.
- Hooks de React.
- APIs específicas del cliente.
- Interacción altamente dinámica.

No utilizar `"use client"` indiscriminadamente.

---

# 12. Estado del frontend

Se deberá diferenciar entre:

```text
UI State
Server State
Form State
Cart State
Auth State
```

No utilizar un único mecanismo global para todo.

El carrito local podrá utilizar almacenamiento del navegador según la implementación elegida.

Los datos provenientes de Django deberán tratarse como server state.

---

# 13. API Client

Las llamadas a la API deberán centralizarse.

Evitar repetir directamente:

```ts
fetch("https://api.../products");
```

por toda la aplicación.

Preferir una capa:

```text
lib/
└── api/
    ├── client.ts
    ├── products.ts
    ├── orders.ts
    └── payments.ts
```

Ejemplo:

```ts
productsApi.list();
productsApi.getBySlug(slug);
ordersApi.create(payload);
```

---

# 14. Manejo de errores frontend

Los errores deberán manejarse explícitamente.

Ejemplo:

```ts
try {
  await createOrder(payload);
} catch (error) {
  // Show controlled user feedback
}
```

No se deberá mostrar directamente información técnica sensible al usuario.

Evitar:

```ts
catch (error) {
  alert(error);
}
```

Preferir mensajes de usuario controlados y logs técnicos separados.

---

# 15. Formularios

Los formularios deberán:

- Validar campos.
- Mostrar errores.
- Manejar loading.
- Evitar doble submit.
- Manejar errores de API.
- Mantener accesibilidad.

En checkout se deberá evitar enviar información parcial o inconsistente al backend.

---

# 16. Backend Python

El backend deberá seguir PEP 8 y las convenciones idiomáticas de Python.

Preferir:

```python
def calculate_order_total(items):
    ...
```

Evitar:

```python
def calculateOrderTotal(items):
    ...
```

---

# 17. Django modular por dominio

El backend deberá organizarse por dominios.

Ejemplo:

```text
apps/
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

Cada módulo deberá evitar depender innecesariamente de detalles internos de otros módulos.

---

# 18. Django Models

Los modelos deberán representar principalmente:

- Persistencia.
- Relaciones.
- Constraints.
- Integridad de datos.
- Comportamiento simple directamente relacionado con la entidad.

No deberán convertirse en contenedores de toda la lógica de negocio.

---

# 19. Service Layer

Las operaciones de negocio complejas deberán utilizar servicios.

Ejemplo:

```text
API View
   ↓
CreateOrderService
   ↓
Validate Cart
   ↓
Validate Stock
   ↓
Calculate Totals
   ↓
Create Order
```

Un service debe representar un caso de uso o una operación de negocio clara.

Evitar servicios gigantes:

```text
MegaOrderService
```

que contengan todo el dominio.

Preferir:

```text
CreateOrderService
ConfirmPaymentService
CancelOrderService
ReserveInventoryService
```

cuando los casos de uso lo justifiquen.

---

# 20. Views / ViewSets

Las views deberán encargarse principalmente de:

- Recibir request.
- Validar entrada mediante serializers.
- Autenticar/autorización.
- Invocar casos de uso.
- Devolver response.

Evitar colocar lógica de negocio compleja directamente dentro de una view.

Evitar:

```python
class OrderViewSet(...):

    def create(self, request):
        # 200 líneas de lógica de negocio
```

Preferir:

```python
class OrderViewSet(...):

    def create(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        order = CreateOrderService.execute(
            serializer.validated_data
        )

        return Response(...)
```

---

# 21. Serializers

Los serializers deberán utilizarse para:

- Validación de entrada.
- Serialización.
- Validaciones relacionadas con representación/API.

Las reglas de negocio complejas deberán permanecer en servicios o componentes de dominio apropiados.

---

# 22. Permissions

La autorización deberá implementarse explícitamente.

No confiar en que una ruta administrativa esté protegida únicamente porque el frontend la oculte.

Ejemplo conceptual:

```text
Request
   ↓
Authentication
   ↓
Permission
   ↓
Service
```

---

# 23. URLs de API

La API utilizará:

```text
/api/v1/
```

Los endpoints deberán utilizar nombres claros y consistentes.

Ejemplo:

```text
GET    /api/v1/products/
GET    /api/v1/products/{id}/
POST   /api/v1/orders/
GET    /api/v1/orders/{id}/
POST   /api/v1/webhooks/payment/
```

Evitar nombres inconsistentes como:

```text
/getProducts
/doOrder
/processSomething
```

---

# 24. Transacciones

Las operaciones que modifiquen múltiples entidades relacionadas deberán utilizar transacciones cuando sea necesario.

Ejemplo:

```python
from django.db import transaction

@transaction.atomic
def confirm_order(...):
    ...
```

Especial atención:

- Inventario.
- Confirmación de órdenes.
- Pagos.
- Reembolsos.
- Operaciones relacionadas.

---

# 25. Inventario

El inventario requiere especial cuidado.

No se deberá implementar una actualización insegura como:

```python
product.stock -= quantity
product.save()
```

sin considerar concurrencia cuando la operación sea crítica.

El diseño definitivo deberá utilizar mecanismos transaccionales apropiados.

---

# 26. Precios

El frontend nunca será fuente de verdad del precio.

El backend deberá:

```text
Cart
 ↓
Product / Variant
 ↓
Current Price
 ↓
Calculate Total
 ↓
Order Item Snapshot
```

Los precios históricos de las órdenes no deberán depender del precio actual del producto.

---

# 27. Webhooks

Los webhooks deberán:

- Validar autenticidad.
- Validar payload.
- Registrar identificador externo.
- Ser idempotentes.
- Manejar reintentos.
- Evitar duplicación de efectos.

Ejemplo:

```text
Webhook
   ↓
Signature Validation
   ↓
Payload Validation
   ↓
Idempotency
   ↓
Service
   ↓
Transaction
```

---

# 28. Excepciones

No utilizar excepciones genéricas como mecanismo principal de control de flujo.

Evitar:

```python
try:
    ...
except Exception:
    pass
```

Esto puede ocultar errores graves.

Preferir excepciones específicas y manejo explícito.

---

# 29. Logs

Los logs deberán proporcionar información útil para diagnosticar problemas.

Evitar:

```text
Something went wrong
```

Preferir información contextual:

```text
Payment webhook processing failed
order_id=...
provider_event_id=...
```

Nunca registrar:

- Passwords.
- Tokens completos.
- Secretos.
- Información sensible de tarjetas.
- Credenciales.

---

# 30. Database Queries

Se deberán evitar consultas innecesarias.

Especial atención a:

- N+1 queries.
- Queries dentro de loops.
- Cargas excesivas.
- Falta de índices.
- Consultas sin filtros adecuados.

Utilizar mecanismos como:

```python
select_related()
prefetch_related()
```

cuando correspondan.

---

# 31. Migrations

Toda modificación de esquema deberá realizarse mediante migrations.

No modificar directamente producción.

Antes de crear una migration:

```bash
python manage.py makemigrations
```

Revisar el resultado.

Después:

```bash
python manage.py migrate
```

En producción, las migraciones deberán ejecutarse mediante el proceso controlado de deployment.

---

# 32. Tests

Todo código nuevo deberá considerar pruebas.

Prioridad:

```text
Business Rules
     ↓
Unit Tests

API
     ↓
Integration Tests

Critical Flows
     ↓
End-to-End Tests
```

Los flujos críticos incluyen:

- Checkout.
- Orden.
- Pago.
- Webhook.
- Inventario.
- Login administrativo.
- Recuperación de contraseña.

---

# 33. Test naming

Los tests deberán describir comportamiento.

Preferir:

```text
test_should_reject_order_when_stock_is_insufficient
```

sobre:

```text
test_order_1
```

En TypeScript:

```text
should reject checkout when stock is insufficient
```

---

# 34. Test independence

Los tests deberán ser independientes.

No depender de:

```text
Orden de ejecución
Datos creados por otro test
Estado global
Base de datos externa compartida
```

Cada test deberá preparar su propio estado cuando corresponda.

---

# 35. Código duplicado

La duplicación deberá evaluarse antes de abstraerse.

No crear:

```text
GenericBaseEverythingService
```

para eliminar dos líneas repetidas.

Primero identificar si la duplicación:

- Es accidental.
- Es estable.
- Representa una misma regla.
- Va a evolucionar conjuntamente.

---

# 36. Comentarios

Los comentarios deben explicar el "por qué", no repetir el "qué".

Evitar:

```python
# Increment stock by quantity
stock += quantity
```

Preferir:

```python
# Lock the inventory row to prevent concurrent overselling.
```

---

# 37. TODOs

Los `TODO` deberán utilizarse con moderación.

Cuando representen trabajo real, deberán asociarse a una issue cuando sea posible.

Evitar:

```text
TODO: fix later
```

Preferir:

```text
TODO(#123): implement shipment provider retry policy
```

---

# 38. Configuración

La configuración deberá estar separada del código.

Ejemplos:

```text
DATABASE_URL
SECRET_KEY
CLOUDINARY_URL
PAYMENT_PROVIDER_KEY
EMAIL_PROVIDER_KEY
```

Nunca incluir valores reales en el repositorio.

---

# 39. Variables de entorno

Se deberán separar por ambiente:

```text
Development
Staging
Production
```

Ejemplo conceptual:

```text
.env.example
.env.local
Staging secrets
Production secrets
```

Los archivos con secretos reales deberán permanecer fuera del repositorio.

---

# 40. Formato automático

El proyecto deberá utilizar herramientas automáticas para reducir discusiones de estilo.

Frontend (`apps/web`):

```text
Biome          formato, lint TS/React/a11y/security, imports, JSON
ESLint mínimo  JSDoc + promise/param-names + reglas que Biome no cubre
Prettier       solo ordenamiento de clases Tailwind
TypeScript     typecheck
```

Backend (`apps/api`):

```text
Ruff           lint + format
Django check
```

La configuración vive en la raíz del monorepo. El pre-commit global dispara la herramienta que corresponde a cada archivo.

---

# 41. Linting

El linting será obligatorio en CI.

El código no deberá fusionarse si existen errores de lint considerados bloqueantes.

Los warnings podrán ser tratados según la política definida por el equipo.

---

# 42. Monorepo y configuración compartida

Cuando exista una configuración común para varias aplicaciones, deberá evaluarse su centralización.

Ejemplo:

```text
biome.json
eslint.config.mjs
prettier.config.mjs
lint-staged.config.mjs
apps/api/pyproject.toml   # Ruff
```

No obstante, cada aplicación podrá tener configuración específica cuando exista una razón técnica.

---

# 43. Dependencias compartidas

Antes de añadir una dependencia a múltiples aplicaciones, evaluar si debe:

- Declararse en cada workspace.
- Compartirse mediante un package.
- Mantenerse como dependencia independiente.

No convertir `packages/` en un contenedor indiscriminado de dependencias.

---

# 44. Turborepo Tasks

Las tareas deberán declararse en `turbo.json`.

Ejemplo conceptual:

```text
build
lint
test
typecheck
dev
```

Las tareas deberán tener correctamente definidas sus dependencias y outputs cuando corresponda.

---

# 45. pnpm

El gestor oficial del monorepo será:

```text
pnpm
```

No se deberán introducir simultáneamente:

```text
npm
yarn
pnpm
```

como gestores alternativos del proyecto.

El repositorio deberá mantener:

```text
pnpm-lock.yaml
```

versionado.

---

# 46. Docker

Las aplicaciones deberán poder ejecutarse mediante Docker cuando corresponda.

Las imágenes deberán:

- Ser reproducibles.
- Utilizar builds apropiados.
- Evitar incluir secretos.
- Minimizar dependencias innecesarias.
- Tener una estrategia clara de producción.

---

# 47. Imports

Los imports deberán mantenerse organizados.

Evitar imports circulares.

Preferir aliases configurados por el proyecto cuando mejoren claridad:

```ts
import { ProductCard } from "@/components/product/ProductCard";
```

en lugar de rutas relativas excesivamente profundas:

```ts
import { ProductCard } from "../../../../components/product/ProductCard";
```

---

# 48. Dependencias entre dominios

En Django, un dominio no deberá acceder indiscriminadamente a los detalles internos de otro.

Preferir:

```text
Orders
   ↓
Inventory Service
```

sobre:

```text
Orders
   ↓
Inventory internal model manipulation
```

cuando la operación represente una regla de negocio.

---

# 49. API Contracts

Los contratos entre frontend y backend deberán mantenerse claros.

Cuando una modificación de API rompa el contrato existente:

- Deberá identificarse.
- Deberá documentarse.
- Deberá coordinarse con frontend.
- Deberá evaluarse versionado o compatibilidad.

No cambiar silenciosamente una respuesta utilizada por el frontend.

---

# 50. Cambios breaking

Antes de introducir un breaking change:

```text
Identify consumers
      ↓
Assess impact
      ↓
Coordinate
      ↓
Implement
      ↓
Test
      ↓
Document
```

---

# 51. Regla de calidad

Antes de considerar un cambio terminado:

```text
Code
 ↓
Lint
 ↓
Type Check
 ↓
Tests
 ↓
Review
 ↓
CI
```

El objetivo es que el código sea:

```text
Correcto
+
Legible
+
Testeable
+
Seguro
+
Mantenible
```

---

# 52. Regla final

> El estándar de código de NORTE debe reducir la cantidad de decisiones triviales que cada desarrollador necesita tomar y aumentar la cantidad de decisiones importantes que pueden discutirse a nivel de arquitectura y negocio.

La consistencia no significa que todo código deba ser idéntico; significa que las diferencias deben existir por razones técnicas claras.
