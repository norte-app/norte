# NORTE — Pull Request Guidelines

## 1. Propósito

Este documento define las reglas operativas para crear, revisar y aprobar Pull Requests (PR) en NORTE.

Complementa:

- `team-rules.md`
- `git-workflow.md`
- `coding-standards.md`
- `testing-strategy.md`

El objetivo es que cada cambio integrado al monorepo sea:

```text
Entendible
+
Revisado
+
Probado
+
Trazable
+
Seguro
```

---

# 2. Cuándo crear un Pull Request

Un PR debe crearse cuando una tarea tenga un incremento funcional o técnico suficientemente claro para ser revisado.

Ejemplos:

```text
feature/product-catalog
fix/cart-validation
refactor/order-service
test/payment-webhook
ci/staging-deployment
```

No se recomienda esperar a acumular múltiples funcionalidades no relacionadas.

---

# 3. Regla fundamental

Todo cambio que llegue a:

```text
develop
main
```

debe pasar por Pull Request.

Está prohibido:

```text
git push origin develop
git push origin main
```

directamente.

---

# 4. Branch de origen

Los PR normales deberán originarse desde ramas de trabajo:

```text
feature/*
fix/*
refactor/*
test/*
docs/*
chore/*
ci/*
```

Los hotfixes utilizan:

```text
hotfix/*
```

y parten de `main`.

---

# 5. Destino del Pull Request

Flujo normal:

```text
feature/*
    ↓
develop
```

Promoción:

```text
develop
    ↓
main
```

Hotfix:

```text
hotfix/*
    ↓
main
```

Después de un hotfix:

```text
main
    ↓
develop
```

para mantener sincronizados los cambios.

---

# 6. Título del Pull Request

Los títulos deberán utilizar Conventional Commits.

Ejemplos:

```text
feat: implement guest checkout
fix: prevent duplicate payment webhook
refactor: simplify inventory service
test: add checkout integration tests
docs: update architecture documentation
ci: configure staging deployment
chore: update dependencies
```

Evitar:

```text
Update
Changes
Fix
New stuff
Final
Final version
```

---

# 7. Tamaño del PR

Los PR deberán mantenerse tan pequeños como sea razonablemente posible.

Un PR pequeño:

- Es más fácil de revisar.
- Reduce errores.
- Reduce conflictos.
- Acelera el feedback.
- Facilita el rollback.

No se debe dividir artificialmente una funcionalidad cuando eso genere más riesgo que beneficio.

---

# 8. Objetivo único

Un PR debe tener un objetivo principal.

Preferir:

```text
PR: Implement product catalog API
```

en lugar de:

```text
PR: Product catalog + payment + Docker + redesign
```

Si existen cambios independientes, deben separarse cuando sea viable.

---

# 9. Descripción obligatoria

Todo PR deberá explicar como mínimo:

```text
¿Qué cambia?
¿Por qué cambia?
¿Cómo se implementó?
¿Cómo se verificó?
¿Existe algún riesgo?
```

---

# 10. Template recomendado

El repositorio deberá disponer de:

```text
.github/
└── pull_request_template.md
```

Contenido recomendado:

```markdown
## Summary

Describe brevemente qué cambia este PR.

## Related Issue

Closes #123

## Changes

- Change 1
- Change 2
- Change 3

## Testing

- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Manual testing

## Screenshots

Add screenshots when applicable.

## Database

- [ ] No database changes
- [ ] Migration included
- [ ] Migration reviewed

## Infrastructure

- [ ] No infrastructure changes
- [ ] Infrastructure changes included

## Security

- [ ] No security impact
- [ ] Security impact reviewed

## Risks

Describe potential risks.

## Rollback

Describe how the change can be reverted if necessary.
```

---

# 11. Issue relacionada

Cuando el trabajo provenga de una issue, el PR debe referenciarla.

Ejemplo:

```text
Closes #142
```

o:

```text
Related to #142
```

Esto mantiene trazabilidad entre:

```text
Requirement
    ↓
Issue
    ↓
Branch
    ↓
Pull Request
    ↓
Deployment
```

---

# 12. Checklist del autor

Antes de solicitar review:

```text
[ ] La funcionalidad cumple el requisito.
[ ] El código sigue coding standards.
[ ] Los tests relevantes están incluidos.
[ ] Los tests pasan localmente.
[ ] El lint pasa.
[ ] El typecheck pasa.
[ ] El build pasa.
[ ] No hay secretos.
[ ] No hay archivos innecesarios.
[ ] La documentación fue actualizada cuando corresponde.
[ ] Las migraciones fueron revisadas.
[ ] El PR tiene una descripción clara.
```

---

# 13. Validaciones locales

Antes de abrir el PR:

Frontend / monorepo:

```bash
pnpm lint
pnpm test
pnpm build
```

Backend:

```bash
python manage.py check
python manage.py test
```

Los comandos exactos pueden evolucionar, pero el principio es obligatorio:

> El desarrollador debe intentar detectar localmente los errores antes de solicitar review.

---

# 14. CI

Después de abrir el PR:

```text
Pull Request
     ↓
CI
     ↓
Install
     ↓
Lint
     ↓
Typecheck
     ↓
Tests
     ↓
Build
```

No se debe fusionar un PR con checks obligatorios fallando.

---

# 15. CI versus revisión humana

CI verifica principalmente:

```text
Código
Tipos
Tests
Build
Reglas automáticas
```

El reviewer debe evaluar:

```text
Diseño
Arquitectura
Lógica
Seguridad
Mantenibilidad
Riesgos
```

CI no reemplaza Code Review.

Code Review tampoco reemplaza CI.

---

# 16. Reviewer

El reviewer debe revisar el cambio como si fuera responsable de mantenerlo durante meses.

Debe preguntarse:

```text
¿Entiendo este código?
¿La solución es correcta?
¿Hay una alternativa más simple?
¿Puede romper otra funcionalidad?
¿Hay problemas de seguridad?
¿Los errores están manejados?
¿Hay tests suficientes?
```

---

# 17. Qué revisar en frontend

Para cambios de Next.js / React:

### Arquitectura

- ¿Server Component o Client Component correctamente elegido?
- ¿El componente tiene una responsabilidad clara?
- ¿Se evita lógica duplicada?

### Estado

- ¿Se usa el mecanismo correcto?
- ¿Se evita estado global innecesario?
- ¿Se diferencia server state de UI state?

### API

- ¿Se utiliza el cliente API oficial?
- ¿Se manejan errores?
- ¿Se evita confiar en datos del frontend?

### UX

- Loading.
- Error.
- Empty state.
- Responsive.
- Accesibilidad.

### Seguridad

- No exponer secretos.
- No confiar en autorización del frontend.

---

# 18. Qué revisar en backend

Para cambios Django / DRF:

### Arquitectura

- ¿La lógica está en la capa correcta?
- ¿Se respeta la separación por dominio?
- ¿Se utiliza Service Layer cuando corresponde?

### API

- Request validation.
- Response.
- Status codes.
- Permissions.
- Error handling.

### Base de datos

- Queries.
- Índices.
- Relaciones.
- Constraints.
- Migrations.

### Concurrencia

Especialmente:

```text
Inventory
Payments
Orders
Webhooks
```

### Seguridad

- Authentication.
- Authorization.
- Input validation.
- Secrets.
- Logs.

---

# 19. Qué revisar en DevOps

Para cambios de infraestructura:

```text
Docker
CI/CD
Vercel
Railway
Environment variables
Secrets
Monitoring
Deployment
```

El reviewer deberá verificar:

- Reproducibilidad.
- Seguridad.
- Rollback.
- Impacto en ambientes.
- Separación de secrets.
- Compatibilidad con staging.
- Impacto en producción.

Los cambios críticos de infraestructura requieren revisión adicional.

---

# 20. Cambios de base de datos

Si el PR modifica el esquema:

```text
Migration required
```

El autor deberá explicar:

```text
¿Qué cambia?
¿Es compatible con datos existentes?
¿Es reversible?
¿Puede bloquear tablas?
¿Necesita deployment en varias fases?
```

---

# 21. Migraciones destructivas

Requieren especial atención:

```text
DROP COLUMN
DROP TABLE
Rename
Mass Update
Type Change
```

Antes de aprobarlas se deberá evaluar:

```text
Backup
Compatibility
Migration time
Rollback
Data loss risk
```

---

# 22. Cambios de pagos

Cualquier cambio relacionado con:

```text
Payment
Refund
Webhook
Payment status
```

se considera crítico.

Requisitos:

```text
2 approvals
CI passing
Tests
Idempotency validation
Error handling
```

Cuando corresponda, deberá probarse contra sandbox.

---

# 23. Cambios de inventario

Cualquier cambio que modifique stock requiere especial revisión.

El reviewer debe verificar:

```text
Transactions
Concurrency
Atomicity
Stock validation
Negative stock prevention
Rollback
```

Debe existir al menos una prueba para el comportamiento crítico afectado.

---

# 24. Cambios de autenticación

Cambios en:

```text
Sessions
Login
Logout
Password reset
Permissions
Authorization
Cookies
```

se consideran críticos.

Deben revisarse desde el punto de vista:

```text
Security
Authentication
Authorization
Session handling
CSRF
Cookie configuration
```

---

# 25. Cambios de webhooks

Los webhooks deben revisar:

```text
Signature validation
Payload validation
Idempotency
Retries
Duplicate events
Logging
Transaction boundaries
```

Nunca se debe asumir que el proveedor enviará exactamente un evento.

---

# 26. Cambios de API

Si se cambia un endpoint utilizado por frontend:

```text
Backend Change
      ↓
API Contract
      ↓
Frontend Impact
```

Debe verificarse:

- Request compatibility.
- Response compatibility.
- Status codes.
- Error format.
- Types.
- Documentation.

Los breaking changes deben identificarse explícitamente.

---

# 27. Breaking Changes

Un breaking change no deberá ocultarse dentro de un PR aparentemente pequeño.

Debe indicar:

```text
BREAKING CHANGE
```

cuando corresponda.

Debe documentar:

```text
Old behavior
New behavior
Affected consumers
Migration strategy
```

---

# 28. Dependencias

Un PR que agregue una dependencia debe justificarla cuando no sea obvia.

Debe considerarse:

```text
Maintenance
Security
License
Bundle size
Performance
Alternatives
```

Evitar introducir una librería únicamente para resolver una tarea trivial.

---

# 29. Comentarios del reviewer

Los comentarios deberán ser:

- Claros.
- Técnicos.
- Respetuosos.
- Accionables.

Preferir:

```text
Could we move this validation to the service layer?
This rule must also be enforced when the API is called directly.
```

Evitar:

```text
This is wrong.
I don't like this.
Do it differently.
```

---

# 30. Tipos de comentarios

Se recomienda distinguir:

```text
Blocking
Suggestion
Question
Nit
```

## Blocking

Debe resolverse antes del merge.

## Suggestion

Mejora recomendada.

## Question

Busca aclarar una decisión.

## Nit

Detalle menor que no debería bloquear el PR.

---

# 31. Resolución de comentarios

Un comentario no debe marcarse como resuelto simplemente para cerrar la conversación.

Debe existir:

```text
Change
or
Explanation
or
Agreed decision
```

Cuando corresponda, el autor debe actualizar el código y responder al comentario.

---

# 32. Reviewer no debe reescribir todo el PR

El reviewer no debe convertir un PR en una oportunidad para imponer preferencias personales.

Los comentarios deben enfocarse en:

```text
Requirements
Architecture
Correctness
Security
Maintainability
Standards
```

No en preferencias personales sin impacto técnico.

---

# 33. Aprobaciones

Cambios normales:

```text
1 approval
```

Cambios críticos:

```text
2 approvals
```

El autor no puede aprobar su propio PR.

---

# 34. CODEOWNERS

Los PR deberán respetar las reglas de:

```text
.github/CODEOWNERS
```

Ejemplo conceptual:

```text
/apps/web/       → Frontend
/apps/api/       → Backend
/infra/          → DevOps
/.github/        → DevOps
/docs/           → Team
```

Los cambios que afecten varias áreas podrán requerir múltiples reviewers.

---

# 35. PR multidisciplinario

Ejemplo:

```text
Frontend
+
Backend
+
DevOps
```

Deberá revisarse desde cada perspectiva cuando el cambio tenga impacto real en las tres áreas.

No todos los PR requieren tres aprobaciones automáticamente.

La revisión debe corresponder al riesgo.

---

# 36. QA y Pull Requests

QA deberá involucrarse según el tipo de cambio.

Ejemplo:

```text
Pure refactor
    ↓
Automated tests

New user flow
    ↓
QA validation

Checkout
    ↓
QA + automated tests

Payment
    ↓
QA + integration + sandbox

Production hotfix
    ↓
Targeted validation
```

---

# 37. Staging

Una vez integrado en `develop`:

```text
develop
   ↓
Staging
   ↓
QA
```

Los problemas encontrados en staging deberán generar un nuevo cambio mediante el flujo normal.

No se deberán corregir directamente sobre el servidor de staging.

---

# 38. PR de promoción a producción

La promoción:

```text
develop
   ↓
main
```

deberá realizarse mediante Pull Request.

El PR de release deberá indicar:

```text
Version
Changes
Known issues
Database migrations
Infrastructure changes
Rollback strategy
QA status
```

---

# 39. Hotfix PR

Los hotfixes deberán:

```text
main
 ↓
hotfix/*
 ↓
PR
 ↓
CI
 ↓
Review
 ↓
main
```

Después:

```text
hotfix
 ↓
develop
```

El PR debe indicar:

```text
Incident
Root cause if known
Fix
Risk
Validation
Rollback
```

---

# 40. Rollback

Todo PR de riesgo alto deberá considerar cómo revertir el cambio.

Ejemplo:

```text
Deployment
   ↓
Issue
   ↓
Rollback
```

Si el cambio incluye base de datos, el rollback debe considerar también la migración y compatibilidad de datos.

---

# 41. Checklist del reviewer

Antes de aprobar:

```text
[ ] Entiendo el propósito del PR.
[ ] El cambio cumple el requisito.
[ ] El diseño es razonable.
[ ] No hay problemas evidentes de seguridad.
[ ] No hay secretos.
[ ] Los tests son suficientes.
[ ] CI pasa.
[ ] Las migraciones fueron revisadas.
[ ] No hay regresiones evidentes.
[ ] El manejo de errores es correcto.
[ ] El PR es suficientemente pequeño o está justificado.
[ ] La documentación fue actualizada cuando corresponde.
```

Para cambios críticos:

```text
[ ] Concurrencia revisada.
[ ] Idempotencia revisada.
[ ] Rollback considerado.
[ ] Impacto de producción revisado.
```

---

# 42. Cuándo aprobar

Un PR puede aprobarse cuando:

```text
Requirement ✓
Code Quality ✓
Tests ✓
CI ✓
Security ✓
Architecture ✓
Documentation ✓
```

No debe aprobarse simplemente porque:

```text
"Funciona en mi máquina"
```

---

# 43. Cuándo solicitar cambios

Se debe solicitar cambios cuando exista:

- Bug.
- Riesgo de seguridad.
- Regla de negocio incorrecta.
- Falta de test crítico.
- Problema arquitectónico relevante.
- Migración peligrosa no revisada.
- CI fallando.
- Breaking change no documentado.

---

# 44. Merge

El PR podrá fusionarse cuando:

```text
CI ✓
Required approvals ✓
Conversations resolved ✓
Branch updated when required ✓
```

La estrategia recomendada será:

```text
Squash and Merge
```

para ramas de trabajo.

---

# 45. Después del merge

El autor deberá comprobar cuando corresponda:

```text
develop
   ↓
Staging
   ↓
Deployment
   ↓
Smoke tests
```

Para cambios críticos se deberá verificar el comportamiento después del despliegue.

---

# 46. PRs que no deben existir

Evitar:

```text
❌ PR sin descripción
❌ PR con CI fallando
❌ PR con secretos
❌ PR gigantesco sin justificación
❌ PR que mezcla tareas no relacionadas
❌ PR sin tests para lógica crítica
❌ PR que modifica producción manualmente
❌ PR que oculta breaking changes
```

---

# 47. Flujo estándar

```text
                  ISSUE
                    │
                    ▼
                Branch
                    │
                    ▼
                Develop
                    │
                    ▼
                 Coding
                    │
                    ▼
                  Tests
                    │
                    ▼
                  Push
                    │
                    ▼
             Pull Request
                    │
                    ▼
                    CI
                    │
              ┌─────┴─────┐
              │           │
            FAIL         PASS
              │           │
              ▼           ▼
             Fix       Code Review
                            │
                            ▼
                       Approval(s)
                            │
                            ▼
                          Merge
                            │
                            ▼
                         develop
                            │
                            ▼
                         Staging
                            │
                            ▼
                           QA
                            │
                            ▼
                        main PR
                            │
                            ▼
                          main
                            │
                            ▼
                       Production
```

---

# 48. Regla final

> Un Pull Request no es únicamente el mecanismo para introducir código al repositorio; es el punto de control donde el equipo verifica que un cambio sea correcto, comprensible, seguro y operable.

La velocidad de desarrollo no debe medirse por cuántos PR se fusionan, sino por cuánto valor puede entregarse sin generar una cantidad insostenible de defectos y deuda técnica.
