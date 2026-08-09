# NORTE — Incident Response

## 1. Propósito

Este documento define el procedimiento oficial para responder a incidentes técnicos y operativos en NORTE.

El objetivo es establecer una respuesta:

```text
Rápida
Coordinada
Trazable
Segura
Sin improvisación
```

Este documento responde:

> ¿Cómo actuamos cuando algo falla?

Mientras que `disaster-recovery.md` responde:

> ¿Cómo recuperamos la plataforma?

---

# 2. Alcance

Aplica a incidentes relacionados con:

```text
Frontend
Backend
Database
Infrastructure
CI/CD
Payments
Shipping
Email
Cloudinary
Authentication
Inventory
Security
Data
```

---

# 3. Qué es un incidente

Un incidente es cualquier evento que:

```text
Afecta disponibilidad
Afecta integridad
Afecta seguridad
Afecta operaciones
Afecta clientes
```

o tiene potencial razonable de producir alguno de estos impactos.

---

# 4. Eventos que NO necesariamente son incidentes

No todo warning es un incidente.

Ejemplos:

```text
Minor UI issue
Non-critical log warning
Expected deployment restart
Known low-priority issue
```

Estos pueden convertirse en:

```text
Bug
Task
Technical Debt
```

según su impacto.

---

# 5. Principios de respuesta

Durante un incidente:

```text
1. Protect users
2. Protect data
3. Contain impact
4. Restore service
5. Communicate clearly
6. Investigate
7. Learn
```

No se debe priorizar encontrar culpables durante la emergencia.

---

# 6. Severidad

NORTE utilizará:

```text
P1 — Critical
P2 — High
P3 — Medium
P4 — Low
```

---

# 7. P1 — Critical

Impacto grave en Production.

Ejemplos:

```text
Complete production outage
Database unavailable
Severe data corruption
Major security breach
Payments broadly unavailable
Authentication broadly unavailable
Critical customer data exposure
```

Respuesta:

```text
Immediate
```

---

# 8. P2 — High

Impacto significativo pero parcialmente controlado.

Ejemplos:

```text
Checkout degraded
High API error rate
Inventory inconsistency
Major external provider failure
Important feature unavailable
```

Respuesta:

```text
Priority
```

---

# 9. P3 — Medium

Impacto limitado.

Ejemplos:

```text
Non-critical endpoint failures
Minor integration degradation
Moderate performance degradation
Limited administrative functionality
```

Respuesta:

```text
Normal operational priority
```

---

# 10. P4 — Low

Impacto bajo.

Ejemplos:

```text
Minor warning
Small visual issue
Non-critical log noise
Low-priority operational issue
```

Puede gestionarse mediante backlog.

---

# 11. Incident Lifecycle

```text
Detection
   ↓
Triage
   ↓
Classification
   ↓
Assignment
   ↓
Containment
   ↓
Investigation
   ↓
Resolution
   ↓
Validation
   ↓
Monitoring
   ↓
Closure
   ↓
Postmortem
```

---

# 12. Detection

Un incidente puede detectarse mediante:

```text
Monitoring
Alert
Customer
Support IT
QA
Developer
Data Analyst
Provider notification
```

---

# 13. Triage

La primera evaluación debe responder:

```text
What happened?
Where?
When?
Who is affected?
How many users?
Is Production affected?
Are data affected?
Are payments affected?
Is the issue ongoing?
```

---

# 14. Incident Commander

Los incidentes P1 y P2 deben tener un Incident Commander.

El Incident Commander coordina:

```text
Technical response
Assignments
Communication
Priorities
Escalation
Decision making
Incident closure
```

No necesariamente debe ser DevOps en todos los casos, pero para incidentes de infraestructura DevOps será el candidato natural.

---

# 15. Incident Commander Responsibilities

Debe:

```text
Declare incident
Assign owners
Define severity
Maintain timeline
Coordinate teams
Avoid duplicate work
Approve major actions
Coordinate communication
Confirm recovery
Close incident
```

---

# 16. Technical Lead

Cuando el incidente sea técnico, se deberá asignar un responsable técnico.

Ejemplo:

```text
Database issue
→ Backend + DevOps

Frontend issue
→ Frontend + QA

Payment issue
→ Backend + DevOps + Data Analyst

Security issue
→ DevOps + Backend
```

---

# 17. Roles

## DevOps

Responsable de:

```text
Infrastructure
Deployments
Containers
CI/CD
Monitoring
Logs
Provider incidents
Recovery
```

## Backend

Responsable de:

```text
Django
API
Database behavior
Business logic
Integrations
```

## Frontend

Responsable de:

```text
Next.js
Client-side errors
UI
Frontend deployments
```

## QA

Responsable de:

```text
Validation
Smoke tests
Regression
Recovery validation
```

## Data Analyst

Responsable de:

```text
Business impact
Data validation
Reconciliation
Business metrics
```

## Support IT

Responsable de:

```text
Customer reports
Operational impact
Communication support
Incident evidence
```

## Scrum Master

Responsable de:

```text
Process
Coordination
Follow-up
Post-incident actions
```

---

# 18. Communication Channel

P1/P2 deberán tener un canal de comunicación dedicado.

Ejemplo:

```text
incident-2026-001
```

El canal deberá contener:

```text
Incident ID
Severity
Start time
Commander
Current status
Actions
```

---

# 19. Incident ID

Cada incidente P1/P2 deberá tener un identificador.

Ejemplo:

```text
INC-2026-001
```

Esto permite correlacionar:

```text
Logs
Alerts
Messages
Tickets
Postmortem
```

---

# 20. Incident Timeline

Durante el incidente registrar:

```text
Timestamp
Event
Action
Owner
Result
```

Ejemplo:

```text
14:02 — Alert received
14:05 — Incident declared
14:10 — Database identified as unavailable
14:15 — Provider outage confirmed
14:45 — Service recovered
15:00 — Smoke tests passed
```

---

# 21. Initial Incident Message

Formato recomendado:

```text
[INC-2026-001] P1 — Production API unavailable

Status: Investigating
Started: 14:02
Impact: Checkout and admin unavailable
Commander: DevOps
Next update: 14:30
```

---

# 22. Status Updates

Durante P1/P2:

```text
What we know
What we don't know
What we're doing
Current impact
Next update
```

No especular sobre causas no confirmadas.

---

# 23. Customer Communication

Si el incidente afecta clientes:

```text
Support IT
```

coordinará la comunicación externa con la información aprobada.

No compartir:

```text
Internal infrastructure details
Security details
Unconfirmed root cause
Credentials
```

---

# 24. Containment

El objetivo es reducir impacto.

Ejemplos:

```text
Rollback deployment
Disable feature
Stop failing integration
Rate-limit traffic
Rotate credential
Disable compromised account
Pause risky operation
```

---

# 25. Containment Before Investigation

Cuando exista riesgo de daño continuo:

```text
Contain first
Investigate second
```

Ejemplo:

```text
Compromised API key
   ↓
Revoke key
   ↓
Investigate exposure
```

---

# 26. Investigation

Una investigación debe utilizar:

```text
Monitoring
Logs
Deployment history
Database metrics
Provider status
Git history
Recent changes
```

---

# 27. Change Correlation

Siempre revisar:

```text
What changed recently?
```

Ejemplos:

```text
Deployment
Migration
Configuration
Secret
Provider change
Infrastructure change
```

No asumir que el último cambio es automáticamente la causa.

---

# 28. Logs

Buscar mediante:

```text
Incident ID
Request ID
Order ID
Payment ID
Timestamp
Error code
```

No solicitar credenciales para investigar logs.

---

# 29. Request ID

Para problemas específicos:

```text
Customer
   ↓
Order ID
   ↓
Support
   ↓
Request ID
   ↓
Logs
   ↓
Root cause
```

Esto permite reducir el tiempo de diagnóstico.

---

# 30. Payment Incident

Si los pagos fallan:

```text
Check provider status
Check API errors
Check webhook status
Check order state
Check payment state
Check idempotency
```

No asumir que un timeout significa que el pago falló.

---

# 31. Payment Ambiguity

Puede existir:

```text
Payment provider = SUCCESS
Application = TIMEOUT
```

En este caso:

```text
Do not retry blindly
```

Debe realizarse reconciliación.

---

# 32. Inventory Incident

Si existe inconsistencia de inventario:

```text
Stop dangerous operations
Check order state
Check inventory movements
Check concurrent operations
Check database transactions
```

No modificar inventario manualmente sin registrar la acción.

---

# 33. Security Incident

Ante una posible vulneración:

```text
Contain
   ↓
Revoke credentials
   ↓
Preserve evidence
   ↓
Assess scope
   ↓
Rotate secrets
   ↓
Recover
   ↓
Review
```

Debe coordinarse con:

```text
secrets-management.md
disaster-recovery.md
```

---

# 34. Data Incident

Si existe posible pérdida o corrupción:

```text
Stop harmful writes
   ↓
Identify scope
   ↓
Protect backups
   ↓
Determine recovery point
   ↓
Validate data
```

---

# 35. Deployment Incident

Si un deployment provoca problemas:

```text
Stop promotion
   ↓
Inspect logs
   ↓
Compare version
   ↓
Rollback if required
   ↓
Health check
   ↓
Smoke tests
```

---

# 36. Rollback Decision

Considerar rollback cuando:

```text
Service unavailable
Critical regression
High error rate
Payment failure
Data corruption risk
Authentication failure
```

No realizar rollback automáticamente si existe riesgo de incompatibilidad de database.

---

# 37. Recovery

Después del fix:

```text
Deploy
 ↓
Health
 ↓
Smoke tests
 ↓
Monitoring
```

No cerrar el incidente inmediatamente después del deploy.

---

# 38. Validation

Validar:

```text
Frontend
Backend
Database
Authentication
Catalog
Cart
Checkout
Orders
Inventory
Payments
```

según el impacto del incidente.

---

# 39. Monitoring Period

Después de recuperar un P1/P2:

```text
Enhanced monitoring
```

durante un período definido por Incident Commander.

Observar:

```text
5xx
Latency
Traffic
Payments
Orders
Database
```

---

# 40. Incident Closure

Un incidente puede cerrarse cuando:

```text
Service recovered
+
Impact resolved
+
Critical flows validated
+
Monitoring stable
+
No immediate action required
```

---

# 41. Closure Message

Ejemplo:

```text
[INC-2026-001] Resolved

Status: Resolved
Started: 14:02
Resolved: 15:00
Impact: Checkout unavailable
Cause: Payment provider outage
Action: Provider recovery + reconciliation
Follow-up: Postmortem required
```

---

# 42. Postmortem

P1 siempre requiere postmortem.

P2 debería requerirlo cuando:

```text
High impact
Repeated incident
Data impact
Security impact
Significant customer impact
```

---

# 43. Postmortem Structure

```text
Incident Summary
Impact
Timeline
Root Cause
Contributing Factors
Detection
Response
What Went Well
What Went Wrong
Corrective Actions
Preventive Actions
Owners
Due Dates
```

---

# 44. Root Cause

La causa raíz debe describirse técnicamente.

Ejemplo:

```text
Incorrect database connection configuration
```

No:

```text
Developer made a mistake
```

---

# 45. Contributing Factors

También identificar:

```text
Missing alert
Missing test
Weak deployment validation
Configuration drift
Insufficient documentation
```

---

# 46. Corrective Actions

Las acciones deben convertirse en tareas concretas.

Ejemplo:

```text
Add payment webhook monitoring
Owner: Backend
Due: 2026-08-15
```

---

# 47. Preventive Actions

Ejemplos:

```text
Add integration test
Improve alert
Add deployment guard
Improve documentation
Rotate credentials
Change architecture
```

---

# 48. Incident Metrics

Se recomienda medir:

```text
MTTD — Mean Time To Detect
MTTA — Mean Time To Acknowledge
MTTR — Mean Time To Recover
Incident Count
Customer Impact
```

---

# 49. MTTD

Tiempo desde:

```text
Incident starts
```

hasta:

```text
Incident detected
```

Objetivo:

```text
Lower is better
```

---

# 50. MTTA

Tiempo desde:

```text
Detection
```

hasta:

```text
Team acknowledgement
```

---

# 51. MTTR

Tiempo desde:

```text
Incident
```

hasta:

```text
Service recovered
```

---

# 52. Incident Review

Periódicamente revisar:

```text
Incident frequency
Recurring causes
MTTD
MTTA
MTTR
Alert quality
```

---

# 53. Recurring Incidents

Si el mismo problema ocurre repetidamente:

```text
Incident
 ↓
Fix
 ↓
Incident again
```

no debe considerarse resuelto permanentemente.

Debe priorizarse una solución estructural.

---

# 54. Incident Documentation

Los incidentes P1/P2 deben quedar documentados.

Ejemplo:

```text
docs/
└── incidents/
    └── INC-2026-001.md
```

No almacenar:

```text
Passwords
Secrets
Private customer data
Payment credentials
```

---

# 55. Incident Runbooks

Los incidentes frecuentes deberían tener runbooks.

Ejemplos:

```text
Database unavailable
Payment provider unavailable
Bad deployment
High 5xx rate
Cloudinary unavailable
```

---

# 56. Escalation

Si el equipo no puede resolver:

```text
Internal escalation
      ↓
Provider support
      ↓
Specialist
      ↓
Management
```

La escalación debe ocurrir según impacto y tiempo.

---

# 57. Provider Incidents

Ante una caída externa:

```text
Check provider status
Capture incident/reference ID
Monitor recovery
Validate integration
Reconcile data
```

---

# 58. Do Not Hide Incidents

Un incidente no debe ocultarse simplemente porque:

```text
Rollback worked
```

Si hubo impacto significativo:

```text
Document
Learn
Prevent
```

---

# 59. Security of Incident Channels

Los canales de incidentes pueden contener información sensible.

No publicar:

```text
Secrets
Passwords
Tokens
Full payment data
Private customer data
```

---

# 60. Incident Response Checklist

```text
[ ] Incident detected
[ ] Severity assigned
[ ] Incident ID created
[ ] Commander assigned
[ ] Communication channel created
[ ] Impact assessed
[ ] Containment executed
[ ] Investigation started
[ ] Cause identified
[ ] Recovery performed
[ ] Health checks passed
[ ] Smoke tests passed
[ ] Monitoring stable
[ ] Incident closed
[ ] Postmortem created when required
[ ] Corrective actions assigned
```

---

# 61. Emergency Command Principle

Durante un P1:

```text
One commander
+
Clear owners
+
One source of truth
+
Frequent updates
```

Evitar:

```text
Multiple people making conflicting production changes
```

---

# 62. Regla final

> Un buen sistema de incident response no evita que ocurran fallos; evita que un fallo se convierta en un desastre.

El ciclo operativo de NORTE será:

```text
Detect
 ↓
Triage
 ↓
Contain
 ↓
Investigate
 ↓
Recover
 ↓
Validate
 ↓
Monitor
 ↓
Learn
 ↓
Improve
```
