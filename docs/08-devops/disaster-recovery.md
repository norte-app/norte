# NORTE — Disaster Recovery

## 1. Propósito

Este documento define la estrategia de recuperación ante desastres de NORTE.

Disaster Recovery (DR) cubre situaciones donde uno o varios componentes críticos de la plataforma dejan de estar disponibles, quedan comprometidos o pierden integridad.

El objetivo es recuperar:

```text
Disponibilidad
+
Datos
+
Operación
+
Integraciones críticas
```

en el menor tiempo razonable.

---

# 2. Alcance

Este documento cubre:

```text
Vercel
Railway
Django
Docker
PostgreSQL
Cloudinary
Payment Provider
Shipping Provider
Email Provider
GitHub
DNS / Domain
Secrets
CI/CD
```

---

# 3. Principios

La recuperación debe priorizar:

```text
1. Personas
2. Seguridad
3. Integridad de datos
4. Disponibilidad
5. Operación de negocio
6. Restauración completa
```

No se debe acelerar una recuperación comprometiendo la integridad de los datos.

---

# 4. Recovery Objectives

Objetivos iniciales:

```text
Production RPO: ≤ 1 hora
Production RTO: ≤ 4 horas
```

Estos valores deberán validarse mediante ejercicios reales y ajustarse a las capacidades contratadas.

---

# 5. Disaster Classification

## P1 — Critical

```text
Production completely unavailable
Database unavailable/corrupted
Major security compromise
Payment system broadly unavailable
Critical data integrity issue
```

## P2 — High

```text
Major functionality unavailable
High checkout failure
Inventory inconsistency
External provider outage
```

## P3 — Medium

```text
Partial functionality degraded
Non-critical integration failure
Performance degradation
```

---

# 6. Disaster Recovery Team

Responsabilidades iniciales:

```text
DevOps
→ Incident commander técnico
→ Infrastructure
→ Deployment
→ Recovery

Backend
→ Application recovery
→ Database compatibility
→ Data integrity

Frontend
→ Vercel / Next.js recovery
→ Client-side validation

QA
→ Recovery validation
→ Smoke tests
→ Regression validation

Data Analyst
→ Business data validation
→ Reconciliation

Support IT
→ Business impact
→ User communication
```

---

# 7. Incident Commander

Para incidentes P1 debe existir una persona responsable de coordinar.

El Incident Commander deberá:

```text
Declare incident
Assign responsibilities
Coordinate communication
Track actions
Decide escalation
Confirm recovery
Close incident
```

No todas las tareas deben ser ejecutadas por la misma persona.

---

# 8. General Recovery Flow

```text
Incident
   ↓
Detection
   ↓
Classification
   ↓
Incident Commander
   ↓
Containment
   ↓
Recovery Strategy
   ↓
Restore
   ↓
Validation
   ↓
Traffic
   ↓
Monitoring
   ↓
Incident Closure
```

---

# 9. Detection

Un desastre puede detectarse mediante:

```text
Monitoring
Alerts
Support
QA
Developer
Customer reports
Provider status
```

La primera señal no necesariamente identifica la causa.

---

# 10. Initial Assessment

Antes de realizar cambios:

```text
What is broken?
When did it start?
Which environment?
Which components?
Are data affected?
Are payments affected?
Are customers affected?
Is the incident ongoing?
```

---

# 11. Containment

El primer objetivo puede ser detener el daño.

Ejemplos:

```text
Disable deployment
Stop failing integration
Disable affected feature
Block compromised credential
Pause dangerous background process
```

---

# 12. Do Not Destroy Evidence

Durante un incidente:

```text
Logs
Deployment history
Provider events
Database state
Error messages
```

pueden ser necesarios para determinar la causa.

No eliminar evidencia sin necesidad.

---

# 13. Scenario: Vercel Outage

Si Vercel presenta una interrupción:

```text
Check Vercel status
   ↓
Determine scope
   ↓
Check existing deployment
   ↓
Wait / provider recovery
```

Si la interrupción es prolongada, evaluar estrategia alternativa.

La aplicación frontend debe poder reconstruirse desde Git.

---

# 14. Vercel Recovery

El frontend debe poder desplegarse nuevamente desde:

```text
Git repository
+
Environment configuration
```

No depender de archivos locales de un desarrollador.

---

# 15. Scenario: Railway Outage

Si Railway presenta una interrupción:

```text
Check Railway status
   ↓
Determine scope
   ↓
Check container
   ↓
Check deployment
   ↓
Check database connectivity
```

Si el problema está en el proveedor, escalar mediante el canal oficial.

---

# 16. Railway Recovery

El backend debe ser reproducible mediante:

```text
Git
+
Dockerfile
+
Environment configuration
```

Esto permite reconstruir el servicio en otra infraestructura si fuera necesario.

---

# 17. Scenario: Django Failure

Si Django falla:

```text
Check logs
   ↓
Check deployment
   ↓
Check environment variables
   ↓
Check database
   ↓
Check external dependencies
```

Si el problema proviene de un deployment:

```text
Rollback known-good version
```

---

# 18. Scenario: Docker Image Failure

Si la imagen no inicia:

```text
Check build logs
Check startup logs
Check environment
Check health endpoint
```

Si existe una versión estable:

```text
Deploy previous image
```

---

# 19. Scenario: PostgreSQL Outage

Si PostgreSQL no está disponible:

```text
Application
   ↓
Database errors
```

Acciones:

```text
Confirm provider status
Check connections
Check credentials
Check storage
Check database health
```

No ejecutar migrations mientras la causa no esté clara.

---

# 20. Scenario: PostgreSQL Corruption

Si existe corrupción:

```text
Stop risky writes
   ↓
Assess scope
   ↓
Identify recovery point
   ↓
Restore isolated instance
   ↓
Validate
   ↓
Reconcile
   ↓
Promote recovered database
```

---

# 21. Scenario: Accidental Data Deletion

Si datos importantes fueron eliminados:

```text
Identify affected records
   ↓
Determine whether soft delete/recovery exists
   ↓
If required, restore backup
   ↓
Extract required data
   ↓
Reconcile
```

No restaurar toda Production automáticamente si solo una pequeña cantidad de datos fue afectada.

---

# 22. Scenario: Bad Database Migration

Si una migration provoca problemas:

```text
Stop deployment
   ↓
Assess schema
   ↓
Assess data
   ↓
Determine compatibility
   ↓
Rollback application if safe
   ↓
Restore / repair if necessary
```

No ejecutar una migration inversa automáticamente.

---

# 23. Scenario: Payment Provider Outage

Si el proveedor de pagos está caído:

```text
Confirm provider status
   ↓
Stop repeated payment attempts if necessary
   ↓
Maintain order consistency
   ↓
Communicate degraded checkout
   ↓
Monitor provider
```

No marcar pagos como exitosos sin confirmación del proveedor.

---

# 24. Payment Reconciliation

Después de un incidente:

```text
Database
   ↔
Payment Provider
```

debe reconciliarse:

```text
Orders
Payments
Refunds
Provider events
```

Especialmente si hubo timeout durante una operación.

---

# 25. Scenario: Shipping Provider Outage

Si el proveedor de envíos falla:

```text
Orders remain stored
Shipment creation may be delayed
```

La recuperación deberá evitar crear envíos duplicados.

Utilizar:

```text
Idempotency
Shipment IDs
Provider status
```

---

# 26. Scenario: Cloudinary Outage

Si Cloudinary está temporalmente indisponible:

```text
Existing product references
        ↓
Remain stored
```

Las operaciones que requieran upload podrán degradarse.

El checkout no debería depender directamente de la capacidad de subir imágenes.

---

# 27. Cloudinary Recovery

Una vez restaurado:

```text
Validate credentials
Validate upload
Validate existing assets
Validate product references
```

No duplicar automáticamente assets sin verificar su existencia.

---

# 28. Scenario: Email Provider Outage

Si el proveedor de email falla:

```text
Orders
Payments
Inventory
```

no deberían quedar inconsistentes únicamente porque no se pudo enviar un correo.

Los emails críticos deberán poder reintentarse.

---

# 29. Scenario: GitHub Outage

Si GitHub está indisponible:

```text
No new normal deployments
```

Los sistemas ya desplegados deben continuar funcionando.

El equipo deberá esperar recuperación o utilizar el procedimiento alternativo previamente aprobado.

---

# 30. Scenario: CI/CD Failure

Si GitHub Actions falla:

```text
Production current version
        ↓
Should continue running
```

Un fallo de CI no debe detener automáticamente la aplicación que ya está en producción.

---

# 31. Scenario: DNS Failure

Si el dominio falla:

```text
Check DNS provider
Check records
Check certificate
Check Vercel domain
```

La infraestructura subyacente puede seguir funcionando aunque el dominio no resuelva.

---

# 32. Scenario: SSL/TLS Failure

Si HTTPS presenta problemas:

```text
Check certificate
Check domain
Check Vercel configuration
Check DNS
```

Nunca desactivar TLS como solución permanente.

---

# 33. Scenario: Secrets Compromise

Si un secreto de Production se compromete:

```text
1. Revoke
2. Rotate
3. Update environment
4. Deploy
5. Validate
6. Review logs
7. Assess impact
```

Debe seguirse también:

```text
secrets-management.md
```

---

# 34. Scenario: Git Repository Compromise

Si existe sospecha de compromiso:

```text
Revoke tokens
Review access
Review deploy keys
Review Actions
Review collaborators
Rotate secrets
Audit recent commits
```

---

# 35. Scenario: Malicious Deployment

Si se detecta código malicioso en Production:

```text
Contain
   ↓
Disable compromised access
   ↓
Rollback known-good release
   ↓
Rotate secrets
   ↓
Review data access
   ↓
Investigate
```

No asumir que un rollback por sí solo elimina el compromiso.

---

# 36. Scenario: Ransomware / Destructive Access

Si existe destrucción deliberada:

```text
Isolate compromised credentials
   ↓
Protect backups
   ↓
Assess infrastructure
   ↓
Restore trusted environment
   ↓
Restore database
   ↓
Rotate credentials
   ↓
Validate
```

Los backups independientes e inmutables son especialmente importantes.

---

# 37. Full Infrastructure Recovery

Si fuera necesario reconstruir NORTE completamente:

```text
1. Git repository
2. Domain / DNS
3. Vercel
4. Railway
5. PostgreSQL
6. Secrets
7. Cloudinary
8. Payment provider
9. Shipping provider
10. Email provider
```

---

# 38. Infrastructure Rebuild

La infraestructura debe ser reconstruible con:

```text
Documentation
+
Configuration
+
Docker
+
GitHub Actions
```

La recuperación no debe depender exclusivamente del conocimiento de una persona.

---

# 39. Database Recovery

Flujo:

```text
Backup
   ↓
Restore
   ↓
Validate schema
   ↓
Validate data
   ↓
Connect Django
   ↓
Health Check
```

---

# 40. Application Recovery

Backend:

```text
Git
 ↓
Docker build
 ↓
Deploy
 ↓
Environment
 ↓
Database
 ↓
Health
```

Frontend:

```text
Git
 ↓
Vercel
 ↓
Environment
 ↓
Deployment
 ↓
Validation
```

---

# 41. External Integrations Recovery

Después de recuperar infraestructura:

```text
Payments
Shipping
Email
Cloudinary
```

deben validarse individualmente.

---

# 42. Business Recovery

La recuperación técnica no significa automáticamente recuperación del negocio.

Debe validarse:

```text
Can customer browse?
Can customer checkout?
Can payment complete?
Can order be created?
Is inventory correct?
Can admin operate?
Can support operate?
```

---

# 43. Customer Communication

Durante incidentes que afecten clientes:

```text
Support IT
```

deberá coordinar comunicación siguiendo la información proporcionada por Incident Commander.

No comunicar causas técnicas no confirmadas.

---

# 44. Incident Timeline

Durante P1/P2 se recomienda mantener:

```text
Timestamp
Event
Action
Owner
Result
```

Ejemplo:

```text
14:02 — Alert triggered
14:05 — DevOps acknowledged
14:12 — Database identified as unavailable
14:20 — Provider incident confirmed
14:45 — Database recovered
15:00 — Smoke tests passed
```

---

# 45. Recovery Validation

Antes de declarar recovery:

```text
[ ] Frontend available
[ ] Backend available
[ ] Database available
[ ] Authentication works
[ ] Catalog works
[ ] Cart works
[ ] Checkout works
[ ] Orders work
[ ] Inventory consistent
[ ] Payment integration validated
[ ] Shipping integration validated
[ ] Email validated
[ ] Monitoring normal
```

---

# 46. Recovery Exit Criteria

Un incidente puede cerrarse cuando:

```text
Service recovered
+
Data integrity verified
+
Critical flows validated
+
Monitoring stable
+
No active containment required
```

---

# 47. Post-Incident Review

Después de P1/P2:

```text
Incident
   ↓
Recovery
   ↓
Postmortem
```

Debe responder:

```text
What happened?
Why?
Why wasn't it detected earlier?
What was the impact?
What worked?
What failed?
What will change?
```

---

# 48. No-Blame Principle

Los postmortems deberán centrarse en:

```text
Systems
Processes
Controls
Detection
Architecture
```

y no en culpar personas.

El objetivo es reducir la probabilidad de repetición.

---

# 49. Recovery Testing

Se recomienda probar:

```text
Database restore
Application redeployment
Secret rotation
Rollback
Provider outage procedures
```

periódicamente.

---

# 50. Disaster Recovery Checklist

```text
[ ] Incident classified
[ ] Incident Commander assigned
[ ] Scope identified
[ ] Containment completed
[ ] Recovery strategy selected
[ ] Backup verified
[ ] Infrastructure recovered
[ ] Database recovered
[ ] Secrets restored/rotated
[ ] External integrations validated
[ ] Smoke tests passed
[ ] Monitoring stable
[ ] Business operations validated
[ ] Communication completed
[ ] Incident documented
```

---

# 51. Dependency Matrix

| Component  | Failure Impact                   | Recovery                                |
| ---------- | -------------------------------- | --------------------------------------- |
| Vercel     | Frontend unavailable             | Redeploy / provider recovery            |
| Railway    | Backend unavailable              | Rollback / redeploy / provider recovery |
| PostgreSQL | Application data unavailable     | Provider recovery / restore             |
| Cloudinary | Image operations degraded        | Provider recovery                       |
| Payment    | Checkout degraded                | Provider recovery / reconciliation      |
| Shipping   | Shipment operations degraded     | Provider recovery / retry               |
| Email      | Notifications degraded           | Retry / provider recovery               |
| GitHub     | Deployment process degraded      | Provider recovery                       |
| DNS        | Domain inaccessible              | Restore DNS                             |
| Secrets    | Authentication/integrations fail | Rotate/reconfigure                      |

---

# 52. Regla de prioridad

Durante un desastre:

```text
Do not make the incident worse.
```

Primero:

```text
Contain
```

Después:

```text
Recover
```

Finalmente:

```text
Optimize
```

---

# 53. Regla final

> Disaster Recovery no consiste en tener un documento para leer durante una crisis. Consiste en tener una infraestructura y procesos que permitan ejecutar ese documento bajo presión.

La estrategia de NORTE debe permitir:

```text
Detect
 ↓
Contain
 ↓
Recover
 ↓
Validate
 ↓
Reconcile
 ↓
Learn
```

y evolucionar mediante pruebas reales de recuperación.
