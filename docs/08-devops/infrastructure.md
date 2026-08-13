# NORTE — Infrastructure

## 1. Propósito

Este documento define la arquitectura de infraestructura de NORTE y la separación entre ambientes.

Establece:

- Dónde se ejecuta cada componente.
- Qué responsabilidades tiene cada proveedor.
- Cómo se separan Development, Staging y Production.
- Qué componentes pertenecen al monorepo.
- Cómo se relacionan Vercel, Railway, PostgreSQL y servicios externos.
- Principios para seguridad, disponibilidad y evolución.

---

# 2. Decisiones confirmadas

La infraestructura inicial utilizará:

```text
Frontend        → Vercel
Backend         → Railway
PostgreSQL      → Neon
Cloudinary      → Imágenes
Payment         → Proveedor pendiente
Shipping        → Proveedor pendiente
Email           → Proveedor pendiente
```

Docker se utilizará para ejecutar Django en producción sobre Railway.

Los ambientes serán:

```text
Development
Staging
Production
```

---

# 3. Arquitectura general

```text
                              INTERNET
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
                 Vercel                      Railway
                    │                           │
                    ▼                           ▼
                 Next.js                 Django + DRF
              Storefront/Admin                 │
                                               │
                                               ▼
                                        PostgreSQL
                                           Neon
                                               │
                    ┌──────────────────────────┼─────────────────────────┐
                    │                          │                         │
                    ▼                          ▼                         ▼
               Cloudinary              Payment Provider          Shipping Provider
                    │
                    ▼
              Product Images

                              │
                              ▼
                         Email Provider
```

---

# 4. Componentes

## 4.1. Frontend

Tecnología:

```text
Next.js
React
TypeScript
```

Hosting:

```text
Vercel
```

Responsabilidades:

- Storefront.
- Admin Panel.
- Renderizado.
- Interacción con usuarios.
- Consumo de API.
- Carrito local.
- Checkout UI.

El frontend no accederá directamente a PostgreSQL.

---

# 5. Backend

Tecnología:

```text
Django
Django REST Framework
Python
```

Hosting:

```text
Railway
```

Ejecución:

```text
Docker Container
```

Responsabilidades:

- API.
- Reglas de negocio.
- Autenticación.
- Autorización.
- Orders.
- Inventory.
- Payments.
- Shipping.
- Returns.
- Complaints.
- Notifications.
- Webhooks.

---

# 6. PostgreSQL — Neon

La base de datos de NORTE es PostgreSQL 16.

Staging y Production corren en **Neon**. Development corre en Docker.

```text
Development   → Docker postgres:16-alpine  (localhost:5434)
Staging       → Neon branch `staging`
Production    → Neon branch `production` (compute siempre encendido)
```

Railway no hospeda PostgreSQL.

Conexión:

```text
Django app (Railway)   → DATABASE_URL pooled de Neon
Migraciones            → DATABASE_URL directa de Neon
```

El valor nunca va a Git. Cada ambiente tiene su propia URL.

Backups y PITR son los de Neon. Restore se hace desde la consola o CLI de Neon, no con dumps improvisados en el container.

Si algún día se cambia de proveedor, solo cambia `DATABASE_URL`. El dominio no conoce Neon.

---

# 7. Cloudinary

Cloudinary será utilizado para:

- Imágenes de productos.
- Assets multimedia.
- Transformaciones de imágenes cuando sean necesarias.

No se utilizará PostgreSQL para almacenar archivos binarios.

PostgreSQL almacenará referencias y metadata necesarias.

---

# 8. Servicios externos

Los proveedores aún pendientes se abstraerán mediante adapters.

```text
Django
  │
  ├── Payment Adapter
  │       ↓
  │   Payment Provider
  │
  ├── Shipping Adapter
  │       ↓
  │   Shipping Provider
  │
  └── Email Adapter
          ↓
      Email Provider
```

Esto permitirá cambiar proveedores sin modificar directamente las reglas de negocio.

---

# 9. Ambientes

NORTE tendrá tres ambientes:

```text
Development
Staging
Production
```

Cada ambiente deberá estar aislado.

---

# 10. Development

Development será utilizado por cada desarrollador.

Arquitectura:

```text
Developer Machine
│
├── Next.js
├── Django
└── PostgreSQL local
```

PostgreSQL podrá ejecutarse mediante:

```text
Docker
```

Los servicios externos deberán utilizar:

- Sandbox.
- Mocks.
- Fakes.
- Configuraciones de desarrollo.

No deberán utilizarse credenciales productivas.

---

# 11. Staging

Staging representa un entorno integrado previo a producción.

Arquitectura:

```text
Vercel
   │
   └── Next.js Staging

Railway
   │
   └── Django Container Staging

Neon
   │
   └── branch staging
```

Staging deberá tener recursos y credenciales independientes de producción.

---

# 12. Production

Production representa el entorno real de clientes.

Arquitectura:

```text
Vercel
   │
   └── Next.js Production

Railway
   │
   └── Django Container Production

Neon
   │
   └── branch production
```

Los recursos de producción deberán estar completamente separados de staging.

---

# 13. Separación de datos

Nunca se deberá utilizar la misma base de datos para:

```text
Staging
Production
```

El aislamiento mínimo será:

```text
PostgreSQL Staging
       ≠
PostgreSQL Production
```

Idealmente cada ambiente tendrá credenciales y recursos independientes.

---

# 14. Separación de secretos

Cada ambiente deberá tener sus propios secretos.

Ejemplo:

```text
Development
├── SECRET_KEY
├── DATABASE_URL
└── API keys development

Staging
├── SECRET_KEY
├── DATABASE_URL
└── API keys sandbox

Production
├── SECRET_KEY
├── DATABASE_URL
└── API keys production
```

Nunca reutilizar credenciales productivas en staging.

---

# 15. Red

El tráfico público esperado será:

```text
Cliente
   ↓ HTTPS
Vercel
   ↓ HTTPS
Railway
   ↓ Secure Connection
PostgreSQL
```

El acceso a PostgreSQL deberá restringirse al backend y a los mecanismos administrativos autorizados.

No exponer PostgreSQL públicamente sin una necesidad explícita.

---

# 16. HTTPS

Todo tráfico externo deberá utilizar HTTPS.

```text
HTTP
 ↓
Redirect
 ↓
HTTPS
```

No se deberán enviar credenciales o información sensible mediante HTTP sin cifrado.

---

# 17. Dominios

La estrategia de dominios será conceptualmente:

```text
Production
norte.<domain>

API
api.<domain>

Staging
staging.<domain>

API Staging
api.staging.<domain>
```

Los dominios reales se configurarán cuando estén definidos.

---

# 18. Frontend — Vercel

Vercel será responsable de:

- Build de Next.js.
- Deployment.
- CDN.
- HTTPS.
- Variables de entorno.
- Preview deployments.
- Integración con Git.

Cada Pull Request podrá generar un Preview Deployment cuando la configuración lo permita.

---

# 19. Backend — Railway

Railway será responsable de ejecutar:

```text
Django
+
Django REST Framework
```

mediante una imagen Docker.

Flujo:

```text
GitHub
   ↓
CI
   ↓
Docker Build
   ↓
Image
   ↓
Railway
   ↓
Django Container
```

---

# 20. PostgreSQL — Neon

Django se conecta solo con:

```text
DATABASE_URL
```

Staging y Production usan las connection strings de Neon (pooled en runtime, directa en migrate).

El valor real nunca deberá almacenarse en Git.

Neon cubre:

- Backup.
- Restore.
- Monitoring.
- Seguridad.
- Escalamiento.

---

# 21. Monorepo

La estructura oficial será:

```text
norte/
│
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│   ├── eslint-config/
│   └── typescript-config/
│
├── docs/
│
├── infra/
│   └── docker/
│
├── .github/
│   ├── workflows/
│   └── CODEOWNERS
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── pnpm-lock.yaml
└── README.md
```

---

# 22. `apps/web`

Contendrá:

```text
Next.js
React
TypeScript
```

Responsabilidades:

```text
Storefront
Admin Panel
Client UI
```

---

# 23. `apps/api`

Contendrá:

```text
Django
Django REST Framework
```

Organización por dominio:

```text
apps/api/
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

---

# 24. `packages`

Los packages se utilizarán únicamente cuando exista código/configuración realmente compartible.

Ejemplo:

```text
packages/
├── eslint-config/
└── typescript-config/
```

No se deberá convertir `packages/` en un contenedor de código sin una responsabilidad clara.

---

# 25. `infra`

Contendrá infraestructura versionada.

Ejemplo:

```text
infra/
└── docker/
    ├── docker-compose.yml
    └── ...
```

Podrá evolucionar posteriormente para contener:

```text
scripts
deployment
infrastructure-as-code
```

cuando sea necesario.

---

# 26. GitHub

GitHub será el punto central del código y automatización.

Responsabilidades:

- Repositorio.
- Pull Requests.
- Issues.
- CODEOWNERS.
- GitHub Actions.
- Historial.
- Auditoría.

---

# 27. Flujo de integración

```text
feature/* | fix/*
        ↓
   PR → staging
        ↓
     CI passed
        ↓
      merged
```

---

# 28. Flujo de producción

```text
PR staging → main
        ↓
     CI passed
        ↓
      merged
        ↓
GitHub Actions
        ↓
  Vercel + Railway
        ↓
       prod
```

---

# 29. Deployment frontend

Conceptualmente:

```text
main
 ↓
Vercel Build
 ↓
Next.js
 ↓
Production
```

Los Preview Deployments podrán utilizarse para validar Pull Requests.

---

# 30. Deployment backend

Conceptualmente:

```text
main
 ↓
Build Docker Image
 ↓
Push / Deployment
 ↓
Railway
 ↓
Django Container
```

El proceso exacto de publicación de imágenes será definido en `ci-cd.md`.

---

# 31. Health Checks

El backend deberá exponer un mecanismo de health check.

Ejemplo:

```text
GET /health/
```

Debe comprobar como mínimo que el proceso Django esté operativo.

Se podrá extender posteriormente para verificar dependencias críticas.

---

# 32. Escalabilidad

La infraestructura deberá permitir escalar:

```text
Next.js
Django
PostgreSQL
```

de forma independiente.

Ejemplo:

```text
High traffic
   ↓
Vercel scales frontend
        +
Railway scales backend
        +
PostgreSQL scales database
```

No se deberá asumir que escalar una sola capa resuelve todos los problemas.

---

# 33. Disponibilidad

Los componentes críticos serán:

```text
Frontend
Backend
Database
Payment Provider
```

La base de datos requiere especial atención porque contiene la fuente de verdad del negocio.

Debe contar con:

- Backups.
- Restore procedure.
- Monitoring.
- Alerting.

---

# 34. Backups

El proveedor PostgreSQL deberá soportar backups adecuados.

Se deberá definir posteriormente:

```text
Backup frequency
Retention
Restore procedure
Point-in-time recovery
```

Estos detalles se documentarán en:

```text
backup-recovery.md
```

---

# 35. Observabilidad

La infraestructura deberá permitir observar:

```text
Application
Infrastructure
Database
External integrations
```

Métricas iniciales:

```text
Request count
Error rate
Latency
CPU
Memory
Database connections
Deployment status
```

Los detalles estarán en:

```text
monitoring.md
```

---

# 36. Seguridad de infraestructura

Principios:

- Least privilege.
- Secrets fuera de Git.
- HTTPS.
- Ambientes aislados.
- Acceso restringido a producción.
- Backups protegidos.
- Logs sin secretos.
- Dependencias actualizadas.
- Docker images controladas.

---

# 37. Acceso a producción

El acceso a producción deberá estar restringido.

No todos los miembros del equipo necesitan acceso administrativo directo.

Como principio:

```text
Developer
   ↓
GitHub PR
   ↓
CI/CD
   ↓
Production
```

La infraestructura deberá reducir la necesidad de cambios manuales.

---

# 38. Cambios manuales

Los cambios manuales en producción deberán ser excepcionales.

Si son necesarios:

```text
Change
   ↓
Authorization
   ↓
Execution
   ↓
Documentation
```

Los cambios repetitivos deberán automatizarse.

---

# 39. Rollback

Cada componente deberá tener una estrategia de rollback.

Frontend:

```text
Previous Deployment
```

Backend:

```text
Previous Docker Image
```

Database:

```text
Migration rollback / recovery strategy
```

Los rollbacks de base de datos requieren especial cuidado porque revertir código no necesariamente revierte datos.

---

# 40. Configuración por ambiente

La configuración deberá mantenerse separada:

```text
Development
Staging
Production
```

No se deberá introducir lógica como:

```python
if production:
    ...
```

para resolver diferencias que deberían ser configuración.

Cuando sea posible:

```text
Environment Variable
       ↓
Application Configuration
```

---

# 41. Principio de infraestructura como código

La infraestructura que pueda versionarse deberá estar representada en código o configuración versionada.

Ejemplos:

```text
Dockerfile
docker-compose.yml
GitHub Actions
Railway configuration
Vercel configuration
```

La elección de Terraform u otra herramienta IaC podrá evaluarse posteriormente.

---

# 42. Ambientes y ramas

Relación oficial:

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

No existe una relación directa:

```text
feature/*
     ↓
main / prod
```

Un hotfix tampoco salta `staging`. Ver `docs/03-development/git-workflow.md`.

---

# 43. Matriz de infraestructura

| Componente     | Development    | Staging          | Production          |
| -------------- | -------------- | ---------------- | ------------------- |
| Next.js        | Local          | Vercel           | Vercel              |
| Django         | Local / Docker | Railway          | Railway             |
| PostgreSQL     | Docker local   | Neon branch      | Neon production     |
| Cloudinary     | Dev/Sandbox    | Staging config   | Production config   |
| Payments       | Sandbox        | Sandbox/Test     | Production          |
| Shipping       | Mock/Sandbox   | Sandbox          | Production          |
| Email          | Test provider  | Staging provider | Production provider |
| GitHub Actions | Sí             | Sí               | Sí                  |

---

# 44. Regla de no contaminación

Los ambientes no deberán compartir accidentalmente:

```text
Database
Secrets
Payment credentials
Email credentials
Cloudinary production assets
Customer data
```

La separación deberá considerarse una propiedad de seguridad.

---

# 45. Evolución de infraestructura

La arquitectura inicial podrá evolucionar.

Posibles etapas:

```text
MVP
 ↓
Managed services
 ↓
Horizontal scaling
 ↓
Advanced observability
 ↓
Infrastructure as Code
 ↓
High availability
```

No se implementará infraestructura compleja antes de que exista una necesidad real.

---

# 46. Decisiones pendientes

Quedan pendientes:

```text
Payment Provider
Shipping Provider
Email Provider
Exact domains
Monitoring provider
Alerting provider
IaC tooling
```

PostgreSQL ya está definido: Neon.

Estas decisiones restantes deberán documentarse cuando se definan.

---

# 47. Regla final

> La infraestructura de NORTE debe ser simple para el equipo, segura para el negocio y reproducible para DevOps.

La arquitectura inicial prioriza:

```text
Vercel
+
Railway
+
Neon (PostgreSQL)
+
Docker
+
GitHub Actions
```

manteniendo los servicios externos desacoplados para permitir evolución futura sin rehacer el núcleo de la aplicación.
