# NORTE — Deployment

## 1. Propósito

Este documento define el procedimiento oficial para desplegar NORTE en Staging y Production.

El objetivo es que cada deployment sea:

```text
Reproducible
Auditable
Seguro
Verificable
Reversible
```

---

# 2. Arquitectura de deployment

```text
GitHub
   │
   ▼
GitHub Actions
   │
   ├───────────────┐
   ▼               ▼
Vercel          Railway
Next.js         Django/Docker
                   │
                   ▼
             Neon PostgreSQL
```

---

# 3. Ambientes

Los deployments siguen el flujo oficial (`docs/03-development/git-workflow.md`):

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

Un deployment normal no debe saltarse Staging.

---

# 4. Deployment de Staging

El deployment de Staging se activa cuando `staging` recibe cambios validados.

Flujo:

```text
staging
   ↓
GitHub Actions
   ↓
CI
   ↓
Build
   ↓
Deploy
   ├── Vercel
   └── Railway
   ↓
Health Checks
   ↓
Smoke Tests
   ↓
Staging Ready
```

---

# 5. Deployment de Production

Production requiere promoción explícita:

```text
PR staging → main
        ↓
     CI passed
        ↓
      merged
        ↓
GitHub Actions
        ↓
       prod
```

El deployment no debe depender de comandos manuales ejecutados desde la máquina de un desarrollador.

---

# 6. Pre-deployment checklist

Antes de desplegar Production:

```text
[ ] Staging validado
[ ] QA aprobado
[ ] Release PR aprobado
[ ] CI passing
[ ] Database migrations revisadas
[ ] Breaking changes revisados
[ ] Secrets configurados
[ ] Rollback definido
[ ] Integraciones externas verificadas
[ ] Comunicación requerida realizada
```

---

# 7. Release PR

El Release PR deberá indicar:

```text
Version
Changes
Features
Bug fixes
Database migrations
Infrastructure changes
Known issues
Rollback strategy
QA status
```

Ejemplo:

```text
Release: v1.2.0

Features:
- Guest checkout
- Product variants

Fixes:
- Cart stock validation

Database:
- Added order snapshots

Infrastructure:
- None

QA:
- Approved
```

---

# 8. Build

El build deberá ejecutarse en CI.

Frontend:

```text
Next.js build
```

Backend:

```text
Docker build
```

No se deberá construir un artefacto en la máquina local y copiarlo manualmente a producción.

---

# 9. Artifact Traceability

Cada deployment debe poder responder:

```text
¿Qué commit está en producción?
¿Qué imagen Docker está ejecutándose?
¿Qué versión de frontend está desplegada?
¿Qué release corresponde?
```

Para backend:

```text
Docker Image
     ↓
Git SHA
```

Ejemplo:

```text
norte-api:a82f31c
```

---

# 10. Frontend Deployment

Vercel gestionará el deployment de Next.js.

Flujo:

```text
main
 ↓
Vercel
 ↓
Build
 ↓
Deployment
 ↓
Production
```

El deployment deberá utilizar las variables de entorno de Production.

---

# 11. Backend Deployment

Railway ejecutará Django mediante Docker.

Flujo:

```text
main
 ↓
Docker Build
 ↓
Image
 ↓
Railway
 ↓
Django Container
```

El container deberá iniciar correctamente y responder al health check.

---

# 12. Database Migration Strategy

Las migrations deben considerarse parte del deployment.

Para cambios simples:

```text
Migration
   ↓
Deploy
   ↓
Health Check
```

Para cambios complejos:

```text
Expand
   ↓
Deploy compatible code
   ↓
Backfill
   ↓
Switch
   ↓
Contract
```

---

# 13. Expand / Contract

Para cambios de esquema potencialmente incompatibles:

### Expand

Agregar nueva estructura sin eliminar la anterior.

```text
Old column
+
New column
```

### Deploy

Publicar código capaz de trabajar con ambas estructuras.

### Backfill

Migrar datos gradualmente cuando sea necesario.

### Contract

Eliminar la estructura antigua únicamente cuando ya no existan consumidores.

---

# 14. Regla de compatibilidad

Debe evitarse:

```text
Database breaking change
        +
Old application still running
```

El código nuevo y el esquema deberán mantener compatibilidad durante la transición.

---

# 15. Orden de Deployment

Cuando frontend, backend y database cambien:

```text
1. Database backward-compatible migration
2. Backend compatible version
3. Health check
4. Frontend
5. Smoke tests
6. Cleanup migration when required
```

El orden exacto podrá variar según el cambio.

---

# 16. Health Check

El backend deberá proporcionar:

```text
GET /health/
```

El deployment deberá verificar:

```text
HTTP 200
```

Si el health check falla:

```text
Deployment
   ↓
FAIL
```

No se debe considerar exitoso un deployment donde el backend no pueda responder.

---

# 17. Readiness

Cuando sea necesario, se podrá utilizar:

```text
/health/live
/health/ready
```

Conceptualmente:

```text
Live
 ↓
Process is running

Ready
 ↓
Process can receive traffic
```

---

# 18. Smoke Tests

Después del deployment se deberán ejecutar pruebas mínimas.

Staging:

```text
Health
Catalog
Product
Cart
API
Admin Login
```

Production:

```text
Health
Homepage
Catalog
Critical API
Admin Login
```

No realizar operaciones destructivas o pagos reales como parte de un smoke test automático de Production.

---

# 19. Database Health

Después de una migration se deberá verificar:

```text
Database connection
Expected schema
Application startup
Critical queries
```

No basta con comprobar que `migrate` terminó correctamente.

---

# 20. Deployment Failure

Si el deployment falla:

```text
Deployment Failed
       ↓
Stop promotion
       ↓
Inspect logs
       ↓
Determine cause
       ↓
Fix / Rollback
       ↓
Verify
```

No realizar múltiples reintentos ciegos.

---

# 21. Backend Rollback

Si una nueva versión de Django falla:

```text
Current Image
     ↓
Previous Known-Good Image
     ↓
Railway
     ↓
Health Check
```

Ejemplo:

```text
a82f31c → bad
7b21d4a → known-good
```

---

# 22. Frontend Rollback

Si Next.js presenta problemas:

```text
Current Vercel Deployment
          ↓
Previous Deployment
          ↓
Rollback
          ↓
Smoke Tests
```

---

# 23. Database Rollback

El rollback de aplicación no implica rollback de datos.

Ejemplo:

```text
Migration applied
       ↓
Application rollback
       ↓
Old application
       ↓
Potential incompatibility
```

Por esta razón:

> Las migrations de Production deben diseñarse preferentemente para ser backward-compatible.

Las migraciones destructivas requieren un procedimiento específico.

---

# 24. Rollback Decision

Se deberá considerar rollback cuando:

```text
Critical functionality unavailable
Payment failures
Data corruption
Authentication failure
High error rate
Deployment instability
```

No se deberá hacer rollback únicamente por un problema visual menor si existe un fix seguro y rápido.

---

# 25. Hotfix Deployment

Para incidentes críticos:

```text
Production incident
       ↓
hotfix/* desde staging
       ↓
PR → staging → CI passed → merged
       ↓
PR → main → CI passed → merged
       ↓
prod
```

Un hotfix no salta `staging`. Detalle en `docs/03-development/git-workflow.md`.

---

# 26. Hotfix Validation

Un hotfix debe tener validación específica:

```text
Bug reproduction
     ↓
Fix
     ↓
Regression test
     ↓
CI
     ↓
Staging when practical
     ↓
Production
```

En incidentes críticos podrá utilizarse una ruta acelerada, pero nunca deberá omitirse la validación esencial.

---

# 27. Secrets durante deployment

Los secrets deberán ser proporcionados por:

```text
GitHub Environments
Vercel Environment Variables
Railway Variables
Secret Manager
```

Nunca:

```text
Dockerfile
Git
PR
Logs
```

---

# 28. Deployment Configuration

La configuración deberá diferenciar:

```text
Staging
Production
```

Ejemplo:

```text
DATABASE_URL
PAYMENT_MODE
CLOUDINARY_URL
API_URL
```

Cada ambiente tendrá valores independientes.

---

# 29. Deployment Locks

Production deberá evitar deployments concurrentes.

Conceptualmente:

```text
Production Deployment
        │
        ▼
Concurrency Lock
        │
        ▼
Deploy
```

Esto evita que dos releases intenten modificar Production simultáneamente.

---

# 30. Manual Approval

Production podrá utilizar una aprobación manual mediante GitHub Environment.

Flujo:

```text
main
 ↓
CI
 ↓
Approval
 ↓
Production Deployment
```

Esto proporciona una barrera adicional contra despliegues accidentales.

---

# 31. Deployment Window

Para cambios de alto riesgo se recomienda definir una ventana adecuada.

Evitar desplegar cambios críticos:

```text
Sin cobertura del equipo
Durante incidentes activos
Sin rollback preparado
```

La política exacta podrá evolucionar según el horario operativo de NORTE.

---

# 32. Zero Downtime

Cuando la plataforma lo permita, los deployments deberán minimizar downtime.

Objetivo:

```text
Old version
    │
    ├── Traffic
    │
    ▼
New version ready
    │
    ▼
Health Check
    │
    ▼
Traffic switched
```

La estrategia real dependerá de las capacidades de Railway y Vercel.

---

# 33. Long-running migrations

No se deberán ejecutar migrations potencialmente largas dentro de una ventana crítica sin evaluar:

```text
Locking
Duration
Table size
Traffic
Rollback
```

Las migraciones grandes deberán diseñarse para minimizar bloqueos.

---

# 34. Deployment de contenido estático

Los assets de frontend serán gestionados por el pipeline de Next.js/Vercel.

Los assets de productos se gestionarán mediante Cloudinary.

No utilizar el filesystem efímero de Railway para almacenar imágenes permanentes.

---

# 35. Deployment de Cloudinary changes

Los cambios en:

```text
Image transformations
Upload logic
Folders
Asset metadata
```

deberán probarse en Staging antes de Production.

---

# 36. Deployment de Payments

Los cambios relacionados con pagos deberán pasar por:

```text
Development
   ↓
Sandbox
   ↓
Staging
   ↓
Sandbox validation
   ↓
Production
```

Se deberá verificar:

```text
Payment
Webhook
Idempotency
Refund
Failure
```

---

# 37. Deployment de Shipping

Los cambios de envíos deberán utilizar:

```text
Mock / Sandbox
```

antes de Production.

---

# 38. Deployment de Email

Los templates y lógica de correo deberán validarse en Staging.

Verificar:

```text
Recipient
Subject
Template
Links
Localization
Data
```

---

# 39. Post-deployment Monitoring

Después de desplegar:

```text
Deployment
 ↓
Health
 ↓
Smoke tests
 ↓
Logs
 ↓
Error rate
 ↓
Latency
```

El equipo deberá observar el sistema durante el período inicial después de cambios relevantes.

---

# 40. Deployment Record

Cada deployment importante deberá poder identificar:

```text
Environment
Version
Git SHA
Date
Actor
Changes
Status
Rollback
```

GitHub, Vercel y Railway deberán conservar el historial correspondiente.

---

# 41. Production Checklist

```text
[ ] Staging approved
[ ] Release PR approved
[ ] CI passing
[ ] Migrations reviewed
[ ] Secrets verified
[ ] External providers verified
[ ] Rollback strategy ready
[ ] Deployment window appropriate
[ ] Monitoring available
[ ] Smoke tests defined
```

---

# 42. Post-deployment Checklist

```text
[ ] Deployment successful
[ ] Backend health check
[ ] Frontend accessible
[ ] Database connected
[ ] Smoke tests pass
[ ] Logs normal
[ ] Error rate normal
[ ] No unexpected alerts
```

---

# 43. Deployment Flow

```text
                    RELEASE
                       │
                       ▼
                  Release PR
                       │
                       ▼
                      CI
                       │
                       ▼
                  QA Approved
                       │
                       ▼
                     main
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
          Vercel              Railway
          Next.js          Docker/Django
                                │
                                ▼
                           PostgreSQL
                                │
             ┌──────────────────┴──────────────────┐
             ▼                                     ▼
        Health Check                           Smoke Tests
             │                                     │
             └──────────────────┬──────────────────┘
                                ▼
                           Production
```

---

# 44. Regla final

> Un deployment no termina cuando el proveedor dice "deployed". Termina cuando el sistema desplegado fue verificado.

La definición de éxito será:

```text
Build
+
Deploy
+
Health
+
Smoke Tests
+
Monitoring
```

Solo entonces se considera completado un deployment.
