# NORTE — CI/CD

## 1. Propósito

Este documento define la estrategia de Continuous Integration y Continuous Delivery/Deployment de NORTE.

El pipeline debe garantizar que:

```text
Código
 ↓
Validación
 ↓
Testing
 ↓
Build
 ↓
Review
 ↓
Staging
 ↓
QA
 ↓
Production
```

sea un proceso reproducible, automatizado y auditable.

---

# 2. Objetivos

El sistema CI/CD debe:

- Detectar errores antes del merge.
- Ejecutar únicamente las validaciones necesarias.
- Aprovechar Turborepo para optimizar tareas.
- Construir artefactos reproducibles.
- Desplegar automáticamente staging.
- Controlar el despliegue a production.
- Mantener trazabilidad entre commit y deployment.
- Facilitar rollback.
- Evitar secretos dentro del repositorio.
- Reducir operaciones manuales.

---

# 3. Herramientas

La plataforma inicial será:

```text
GitHub
   ↓
GitHub Actions
   ↓
Turborepo
   ↓
Vercel
   ↓
Railway
```

Backend:

```text
Django
Docker
Railway
```

Frontend:

```text
Next.js
Vercel
```

Base de datos:

```text
Managed PostgreSQL
```

---

# 4. Principio general

El pipeline deberá seguir:

```text
Fast Feedback
     ↓
Validation
     ↓
Tests
     ↓
Build
     ↓
Deployment
```

Las tareas rápidas deben ejecutarse antes que las costosas.

---

# 5. Eventos GitHub

El CI deberá ejecutarse principalmente en:

```text
Pull Request
Push a develop
Push a main
```

Opcionalmente:

```text
Manual workflow_dispatch
```

para operaciones controladas.

---

# 6. Pull Request CI

Cada PR deberá ejecutar como mínimo:

```text
Install
 ↓
Lint
 ↓
Typecheck
 ↓
Unit Tests
 ↓
Integration Tests
 ↓
Build
```

El PR no podrá fusionarse si falla un check obligatorio.

---

# 7. Pipeline conceptual de PR

```text
Pull Request
     │
     ▼
Checkout
     │
     ▼
Setup Node + pnpm
     │
     ▼
Install Dependencies
     │
     ▼
Determine affected workspaces
     │
     ├───────────────┬───────────────┐
     ▼               ▼               ▼
   Lint           Typecheck        Tests
     │               │               │
     └───────────────┼───────────────┘
                     ▼
                   Build
                     │
                     ▼
                   PASS
```

---

# 8. Turborepo

Turborepo será utilizado para coordinar las tareas del monorepo.

Ejemplos:

```bash
pnpm turbo lint
pnpm turbo test
pnpm turbo build
```

Turborepo deberá encargarse de:

- Dependency graph.
- Task orchestration.
- Parallel execution.
- Local caching.
- Remote caching cuando se habilite.

---

# 9. Affected Workspaces

El CI deberá evitar ejecutar innecesariamente todo el monorepo.

Conceptualmente:

```text
PR
 │
 ▼
Changed files
 │
 ▼
Dependency graph
 │
 ├── web affected
 ├── api affected
 └── package affected
```

Cuando un package compartido cambie:

```text
packages/shared
       │
       ├── web affected
       └── api / consumers affected
```

La configuración exacta dependerá del grafo definido en `turbo.json`.

---

# 10. Turbo cache

Turborepo deberá aprovechar cache para tareas deterministas.

Ejemplo:

```text
Commit A
 ↓
Build
 ↓
Cache

Commit B
 ↓
Same inputs
 ↓
Cache hit
```

Esto reduce tiempos de CI.

---

# 11. Remote Cache

Se podrá habilitar Remote Cache de Turborepo cuando aporte un beneficio real al equipo.

Con 7 integrantes, puede resultar especialmente útil.

La configuración deberá mantener las credenciales fuera del repositorio.

---

# 12. pnpm Cache

GitHub Actions deberá aprovechar el cache de pnpm cuando sea compatible con la configuración.

Objetivo:

```text
CI
 ↓
Restore dependency cache
 ↓
pnpm install
 ↓
Fast
```

---

# 13. Lockfile

El CI deberá utilizar:

```bash
pnpm install --frozen-lockfile
```

No se deberán modificar dependencias automáticamente durante CI.

Si el lockfile no coincide con `package.json`, el pipeline deberá fallar.

Esto garantiza instalaciones reproducibles.

---

# 14. Node Version

GitHub Actions deberá utilizar la versión oficial del proyecto.

La versión deberá estar definida de forma centralizada, por ejemplo:

```text
package.json
.nvmrc
```

No utilizar versiones arbitrarias diferentes entre workflows.

---

# 15. Python Version

El backend deberá utilizar la versión oficial definida por el proyecto.

La configuración deberá centralizarse mediante:

```text
.python-version
```

o la estrategia establecida en `pyproject.toml`.

---

# 16. Backend CI

Para `apps/api`:

```text
Install Python
 ↓
Install dependencies
 ↓
Django check
 ↓
Lint
 ↓
Tests
 ↓
Build Docker image
```

El build Docker podrá ejecutarse en una etapa específica cuando no sea necesario para cada validación temprana.

---

# 17. Frontend CI

Para `apps/web`:

```text
Install Node
 ↓
pnpm install
 ↓
Lint
 ↓
Typecheck
 ↓
Tests
 ↓
Next.js build
```

---

# 18. PostgreSQL en CI

Los tests de integración del backend deberán ejecutarse contra PostgreSQL.

Opciones:

```text
GitHub Actions Service Container
```

o:

```text
Dedicated test PostgreSQL
```

La opción recomendada inicialmente será un service container de PostgreSQL dentro de GitHub Actions.

Conceptualmente:

```text
GitHub Runner
│
├── Django Tests
│
└── PostgreSQL Test Service
```

No utilizar staging ni production para tests.

---

# 19. Test Database

La base de datos utilizada durante CI será efímera.

```text
Job starts
   ↓
PostgreSQL starts
   ↓
Migrations
   ↓
Tests
   ↓
Job ends
   ↓
Database destroyed
```

---

# 20. Migrations en CI

El pipeline deberá validar que las migrations estén consistentes.

Conceptualmente:

```bash
python manage.py makemigrations --check --dry-run
```

Si existen cambios de modelo sin migration:

```text
CI FAIL
```

Esto evita que código y esquema queden desincronizados.

---

# 21. Django Checks

El CI deberá ejecutar:

```bash
python manage.py check
```

Esto debe ejecutarse antes de considerar el backend válido.

---

# 22. Backend Tests

Ejemplo:

```bash
python manage.py test
```

o la herramienta de testing oficial definida por el proyecto.

Los tests críticos deberán ejecutarse obligatoriamente.

---

# 23. Frontend Tests

Los tests deberán ejecutarse mediante la herramienta oficial del frontend.

Ejemplo conceptual:

```bash
pnpm --filter web test
```

La implementación definitiva dependerá de la librería seleccionada.

---

# 24. Build

Antes del merge deberá verificarse que el proyecto pueda construirse.

Monorepo:

```bash
pnpm turbo build
```

El build debe utilizar las mismas variables necesarias para compilar, pero nunca secretos productivos.

---

# 25. Secrets en CI

Los secretos deberán utilizar GitHub Secrets o mecanismos equivalentes.

Nunca:

```yaml
env:
  API_KEY: "real-secret"
```

dentro del workflow.

Los secretos deberán separarse por ambiente.

---

# 26. Ambientes GitHub

Se recomienda utilizar GitHub Environments:

```text
staging
production
```

Esto permite aplicar:

- Secrets separados.
- Protection rules.
- Approvals.
- Deployment history.

---

# 27. Deployment a Staging

Cuando `develop` reciba un cambio validado:

```text
develop
   ↓
GitHub Actions
   ↓
CI
   ↓
Deploy
   ├── Vercel
   └── Railway
   ↓
Staging
```

El objetivo es que staging represente el estado integrado de `develop`.

---

# 28. Frontend Staging

Vercel deberá desplegar la versión correspondiente a staging.

Conceptualmente:

```text
develop
   ↓
Vercel
   ↓
staging
```

Las variables de entorno deberán apuntar a:

```text
Django API Staging
```

Nunca a production.

---

# 29. Backend Staging

Railway deberá desplegar la imagen Docker correspondiente al commit integrado.

Conceptualmente:

```text
develop
   ↓
Docker Build
   ↓
Railway
   ↓
Django Staging
```

---

# 30. Production Deployment

Production deberá tener un control adicional.

Flujo:

```text
develop
   ↓
Staging
   ↓
QA
   ↓
Release PR
   ↓
main
   ↓
CI
   ↓
Production
```

---

# 31. Protección de Production

El deployment de production deberá requerir:

```text
CI passing
+
Required approvals
+
Protected main
```

GitHub Environment `production` podrá requerir aprobación manual antes del deployment.

---

# 32. Deployment Frontend Production

```text
main
 ↓
Vercel
 ↓
Build
 ↓
Deploy
 ↓
Production
```

Vercel deberá mantener historial de deployments para permitir rollback.

---

# 33. Deployment Backend Production

```text
main
 ↓
Docker Build
 ↓
Image
 ↓
Railway
 ↓
Django
 ↓
Health Check
 ↓
Production
```

El artefacto deberá poder relacionarse con el commit desplegado.

---

# 34. Docker Image Traceability

Las imágenes deberán utilizar identificadores trazables.

Ejemplo:

```text
norte-api:<GIT_SHA>
```

Esto permite:

```text
Production
 ↓
Running image
 ↓
Git SHA
 ↓
Source code
```

---

# 35. Release

Las releases podrán identificarse mediante tags:

```text
v1.0.0
v1.1.0
v1.1.1
```

Cuando se adopte formalmente Semantic Versioning, el proceso de release deberá documentarse.

---

# 36. Database Migrations en Deployment

Las migraciones de producción deberán ser una etapa explícita.

Conceptualmente:

```text
Deploy
 ↓
Migration
 ↓
Health Check
 ↓
Traffic
```

Para migraciones complejas:

```text
Expand
 ↓
Deploy compatible code
 ↓
Backfill
 ↓
Contract
```

No se deberán ejecutar migraciones destructivas sin evaluar compatibilidad.

---

# 37. Health Checks post-deployment

Después del deployment:

```text
Deploy
 ↓
GET /health/
 ↓
200 OK
```

Si falla:

```text
Deployment Failed
```

y se deberá activar el procedimiento de rollback o investigación.

---

# 38. Smoke Tests

Después de staging:

```text
Health
 ↓
Homepage
 ↓
Catalog
 ↓
Product
 ↓
API
 ↓
Admin Login
```

Después de production se ejecutará un conjunto mínimo y seguro de smoke tests.

---

# 39. Rollback Frontend

Si el frontend falla:

```text
Current Deployment
        ↓
Previous known-good deployment
        ↓
Rollback
```

Vercel proporciona historial de deployments que deberá utilizarse como parte del procedimiento.

---

# 40. Rollback Backend

Si el backend falla:

```text
Current Docker Image
        ↓
Previous Docker Image
        ↓
Railway
        ↓
Health Check
```

Ejemplo:

```text
a82f31c
 ↓
7b21d4a
```

---

# 41. Rollback Database

El rollback de código no implica automáticamente rollback de base de datos.

Ejemplo peligroso:

```text
Migration
 ↓
Deploy
 ↓
Rollback code
```

Si la nueva versión modificó el esquema de forma incompatible, volver atrás puede romper la aplicación.

Por eso se deberá priorizar:

```text
Backward-compatible migrations
```

y estrategias:

```text
Expand
Contract
```

para cambios complejos.

---

# 42. Concurrencia de deployments

No deberán ejecutarse múltiples deployments de production simultáneamente.

GitHub Actions deberá utilizar concurrency controls cuando corresponda.

Conceptualmente:

```text
Production deployment
        │
        └── concurrency group
```

Si ya existe un deployment activo, el siguiente deberá esperar o ser cancelado según el tipo de workflow.

---

# 43. Cancelación de CI

Para Pull Requests con múltiples pushes:

```text
Commit A → CI
Commit B → CI
Commit C → CI
```

El workflow antiguo podrá cancelarse cuando ya no sea relevante.

Esto reduce consumo de CI.

---

# 44. Pull Request Preview

Vercel podrá crear Preview Deployments para PRs:

```text
PR
 ↓
Vercel Preview
 ↓
Frontend
```

Cuando sea posible, el frontend deberá apuntar a un backend de preview/staging apropiado.

No se deberá conectar un preview arbitrario directamente a production.

---

# 45. CI Security

El workflow deberá seguir:

- Least privilege.
- Permissions mínimas.
- Secrets protegidos.
- Dependencias controladas.
- Actions versionadas.
- Evitar ejecutar código no confiable con secretos de producción.

Especial atención a workflows disparados por Pull Requests externos.

---

# 46. GitHub Actions Permissions

Los workflows deberán utilizar permisos mínimos.

Conceptualmente:

```yaml
permissions:
  contents: read
```

y ampliar únicamente cuando sea necesario.

---

# 47. Actions

Las GitHub Actions utilizadas deberán fijarse a versiones conocidas.

Evitar depender indiscriminadamente de:

```text
@latest
```

cuando la acción permita versionado estable.

Las actualizaciones de Actions deberán revisarse.

---

# 48. Dependabot / Renovate

Se podrá utilizar Dependabot o Renovate para detectar actualizaciones.

Ejemplo:

```text
Dependency update
   ↓
Pull Request
   ↓
CI
   ↓
Review
```

No se recomienda auto-mergear automáticamente dependencias críticas sin políticas adecuadas.

---

# 49. Caching

El pipeline podrá utilizar:

```text
pnpm cache
Turbo cache
Docker layer cache
```

pero la corrección no debe depender del cache.

Si el cache desaparece:

```text
Clean Build
   ↓
Must still pass
```

---

# 50. Failure handling

Cuando CI falle:

```text
CI Failed
   ↓
Developer investigates
   ↓
Fix
   ↓
Push
   ↓
CI
```

No se deberá saltar el check simplemente para conseguir un merge.

---

# 51. Workflow recomendado

La estructura inicial de GitHub Actions podrá ser:

```text
.github/
└── workflows/
    ├── ci.yml
    ├── staging.yml
    └── production.yml
```

Posteriormente podrá dividirse por responsabilidad si la complejidad aumenta.

---

# 52. `ci.yml`

Responsabilidad:

```text
Pull Requests
develop
```

Validaciones:

```text
Install
Lint
Typecheck
Tests
Build
Docker build validation
```

---

# 53. `staging.yml`

Responsabilidad:

```text
develop
```

Proceso:

```text
CI
 ↓
Build
 ↓
Deploy Vercel
 ↓
Build Docker
 ↓
Deploy Railway
 ↓
Health Check
 ↓
Smoke Tests
```

---

# 54. `production.yml`

Responsabilidad:

```text
main
```

Proceso:

```text
CI
 ↓
Build
 ↓
Production approval
 ↓
Database migration
 ↓
Deploy backend
 ↓
Deploy frontend
 ↓
Health checks
 ↓
Smoke tests
```

El orden exacto deberá validarse para evitar incompatibilidades entre frontend, backend y base de datos.

---

# 55. Orden recomendado de deployment

Cuando frontend y backend cambien conjuntamente:

```text
1. Database backward-compatible changes
2. Backend compatible version
3. Frontend
4. Validation
5. Cleanup / contract changes
```

Esto reduce ventanas de incompatibilidad.

---

# 56. Monorepo dependency graph

El pipeline deberá considerar:

```text
packages
   ↓
web
api
```

Si cambia una configuración compartida:

```text
packages/typescript-config
        ↓
web affected
```

Si cambia exclusivamente:

```text
apps/web
```

no debería ser obligatorio reconstruir componentes completamente independientes cuando Turborepo pueda determinarlo.

---

# 57. CI Definition of Done

Un PR está técnicamente listo cuando:

```text
✓ Lint
✓ Typecheck
✓ Unit tests
✓ Integration tests
✓ Build
✓ Required security checks
✓ Docker build when applicable
```

---

# 58. Staging Definition of Done

Una versión está lista para QA cuando:

```text
✓ CI
✓ Deployment
✓ Database migrations
✓ Backend health
✓ Frontend available
✓ Smoke tests
```

---

# 59. Production Definition of Done

Una release está lista para production cuando:

```text
✓ Staging validated
✓ QA approved
✓ Release PR approved
✓ CI passing
✓ Database migration reviewed
✓ Rollback understood
✓ Production secrets configured
```

---

# 60. Flujo completo

```text
                         GitHub
                            │
                            ▼
                         PR
                            │
                            ▼
                      GitHub Actions
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
            Lint        Typecheck        Tests
              │             │             │
              └─────────────┼─────────────┘
                            ▼
                          Build
                            │
                            ▼
                         Review
                            │
                            ▼
                         develop
                            │
                            ▼
                         Staging
                     ┌──────┴──────┐
                     ▼             ▼
                  Vercel        Railway
                  Next.js      Docker/Django
                     │             │
                     └──────┬──────┘
                            ▼
                            QA
                            │
                            ▼
                       Release PR
                            │
                            ▼
                          main
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
           Vercel                      Railway
          Next.js                  Docker/Django
              │                           │
              └─────────────┬─────────────┘
                            ▼
                        Production
```

---

# 61. Principio de seguridad

> CI/CD debe tener permisos suficientes para entregar software, pero no más permisos de los necesarios.

El pipeline debe ser considerado parte de la superficie de seguridad del sistema.

---

# 62. Regla final

> Si un deployment depende de que una persona recuerde manualmente una serie de pasos, ese proceso todavía no está suficientemente automatizado.

NORTE deberá evolucionar hacia:

```text
Git
 ↓
Automated Validation
 ↓
Automated Build
 ↓
Controlled Deployment
 ↓
Automated Verification
 ↓
Observable Production
```

La automatización deberá aumentar progresivamente sin sacrificar control sobre production.
