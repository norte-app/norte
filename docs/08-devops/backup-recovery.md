# NORTE — Backup & Recovery

## 1. Propósito

Este documento define la estrategia de backups y recuperación de NORTE.

El objetivo es garantizar que los datos críticos puedan recuperarse ante:

```text
Accidental deletion
Database corruption
Infrastructure failure
Deployment failure
Security incident
Provider outage
Human error
```

---

# 2. Principios

Los backups deben ser:

```text
Automáticos
Verificables
Aislados
Cifrados cuando corresponda
Retenidos según política
Restaurables
Documentados
```

> Un backup que nunca ha sido restaurado no debe considerarse confiable.

---

# 3. Datos críticos

NORTE deberá proteger principalmente:

```text
Orders
Customers
Products
Categories
Inventory
Product variants
Returns
Complaints
Payment-related records
Shipping-related records
Admin data
```

---

# 4. Datos que no forman parte del backup principal

Los assets almacenados en Cloudinary no deben depender del backup de PostgreSQL.

La estrategia de imágenes deberá considerar:

```text
Cloudinary
   ↓
Provider-level protection
   +
Asset references in PostgreSQL
```

La recuperación de imágenes deberá evaluarse según las capacidades del plan de Cloudinary contratado.

---

# 5. Base de datos

PostgreSQL es el componente principal que requiere backup.

```text
Application
    ↓
PostgreSQL
    ↓
Backup
```

El backup deberá ser independiente del filesystem del container Django.

---

# 6. Production Database

Production deberá contar con backups administrados por el proveedor de PostgreSQL o una estrategia externa equivalente.

Se deberá confirmar:

```text
Backup frequency
Retention
Point-in-time recovery
Encryption
Restore procedure
Geographic redundancy
```

antes de considerar la estrategia definitiva.

---

# 7. Staging Database

Staging también deberá disponer de mecanismos de recuperación razonables, aunque con una política menos estricta que Production.

No se deberán utilizar backups de Production como mecanismo cotidiano de staging.

---

# 8. Development Database

Development utilizará PostgreSQL local.

No se requiere una política formal de backup para datos locales.

Sin embargo, el esquema debe poder reconstruirse mediante:

```text
Migrations
Seeds
Fixtures
```

---

# 9. Backup Types

La estrategia podrá incluir:

```text
Full backup
Incremental backup
WAL / Point-in-time recovery
Logical backup
```

La combinación concreta dependerá del proveedor PostgreSQL seleccionado.

---

# 10. Point-in-Time Recovery

Production debería soportar, cuando el proveedor lo permita:

```text
Point-in-Time Recovery
```

Esto permite recuperar la base hasta un momento determinado.

Ejemplo:

```text
10:00  Normal
10:15  Normal
10:30  Accidental deletion
10:45  Detection

Recovery target
10:29
```

---

# 11. RPO

RPO significa:

```text
Recovery Point Objective
```

Representa cuánto dato estamos dispuestos a perder como máximo ante un incidente.

Para NORTE se recomienda definir inicialmente:

```text
Production RPO objetivo: ≤ 1 hora
```

El valor final deberá validarse contra las capacidades y costos del proveedor.

---

# 12. RTO

RTO significa:

```text
Recovery Time Objective
```

Representa cuánto tiempo puede tardar la recuperación.

Objetivo inicial recomendado:

```text
Production RTO objetivo: ≤ 4 horas
```

El objetivo definitivo deberá validarse mediante pruebas reales.

---

# 13. RPO/RTO Matrix

| Ambiente    | RPO objetivo | RTO objetivo |
| ----------- | -----------: | -----------: |
| Development |          N/A |          N/A |
| Staging     |          24h |           8h |
| Production  |         ≤ 1h |         ≤ 4h |

Estos valores son objetivos operativos, no garantías del proveedor.

---

# 14. Backup Frequency

La frecuencia definitiva dependerá del servicio PostgreSQL contratado.

Como mínimo se deberá buscar:

```text
Automated daily backup
```

Para Production se recomienda además:

```text
Point-in-time recovery
```

si está disponible y es económicamente razonable.

---

# 15. Backup Retention

Se recomienda una política inicial:

```text
Daily backups
   ↓
At least 7 days
```

Production deberá evaluar retenciones mayores:

```text
7 days
30 days
90 days
```

según necesidades legales y de negocio.

---

# 16. Backup Encryption

Los backups deberán estar cifrados:

```text
At rest
```

y protegidos durante transferencia:

```text
In transit
```

Las claves deberán estar bajo mecanismos seguros del proveedor o infraestructura.

---

# 17. Backup Access

El acceso a backups de Production deberá estar restringido.

No todos los desarrolladores necesitan permisos para:

```text
Download
Delete
Restore
```

backups de Production.

---

# 18. Backup Deletion

La eliminación de backups deberá estar protegida.

Cuando sea posible:

```text
Least privilege
+
Retention policy
+
Provider protection
```

deberán evitar eliminaciones accidentales.

---

# 19. Backup Naming

Si se generan backups manuales o externos, deberán identificarse claramente.

Ejemplo:

```text
norte-prod-postgres-2026-08-09.sql.gz
```

No incluir secretos en el nombre.

---

# 20. Logical Backup

Podrá utilizarse:

```bash
pg_dump
```

para generar backups lógicos.

Ejemplo conceptual:

```bash
pg_dump "$DATABASE_URL" > backup.sql
```

Nunca incluir:

```text
DATABASE_URL
```

real dentro de scripts versionados.

---

# 21. Restore Logical Backup

Ejemplo conceptual:

```bash
psql "$DATABASE_URL" < backup.sql
```

El procedimiento definitivo dependerá del proveedor y configuración de PostgreSQL.

---

# 22. Restore Environment

Los restores de Production deberán probarse preferentemente en una base aislada antes de afectar Production.

```text
Backup
   ↓
Restore Test Database
   ↓
Validation
   ↓
Application Test
```

---

# 23. Restore Validation

Después de restaurar:

```text
Database connects
Migrations consistent
Tables present
Critical records present
Indexes available
Application starts
Critical queries work
```

---

# 24. Backup Verification

No basta con comprobar:

```text
Backup created
```

Debe comprobarse:

```text
Backup created
+
Backup readable
+
Backup restorable
```

---

# 25. Automated Verification

Cuando la plataforma lo permita, se deberá automatizar:

```text
Backup
 ↓
Restore test
 ↓
Validation
 ↓
Report
```

---

# 26. Restore Testing

Se recomienda ejecutar pruebas de restore periódicas.

Objetivo inicial:

```text
At least quarterly
```

Para sistemas críticos podrá incrementarse la frecuencia.

---

# 27. Recovery Drill

Un recovery drill deberá simular:

```text
Database unavailable
       ↓
Restore
       ↓
Application reconnect
       ↓
Health check
       ↓
Smoke tests
```

El tiempo real obtenido deberá compararse contra:

```text
RTO
```

---

# 28. Disaster Scenarios

La estrategia debe contemplar:

```text
Database corruption
Database deletion
Provider outage
Credential compromise
Bad migration
Application deployment failure
Human error
```

---

# 29. Bad Migration

Si una migration provoca corrupción:

```text
Stop further changes
      ↓
Assess impact
      ↓
Identify recovery point
      ↓
Restore / repair
      ↓
Validate
```

No ejecutar automáticamente otro rollback de migration sin entender el estado de los datos.

---

# 30. Accidental Deletion

Ejemplo:

```text
Admin deletes product
```

Si la aplicación permite recuperación lógica:

```text
Soft delete
```

podrá evitar depender inmediatamente de un database restore.

Los datos críticos que puedan requerir recuperación deberán considerar mecanismos apropiados de soft delete/audit.

---

# 31. Orders

Las órdenes son datos de alto valor.

No deberían eliminarse físicamente de forma indiscriminada.

Se recomienda considerar:

```text
Business retention
+
Audit history
+
Database backup
```

---

# 32. Inventory

Inventario también es crítico.

Un restore puede devolver:

```text
Old stock state
```

Por eso la recuperación deberá analizar:

```text
Orders after backup
Inventory movements
Payments
Shipments
```

antes de volver a operar normalmente.

---

# 33. Payments

Los registros de pagos deben tratarse con cuidado.

Un restore de base de datos no necesariamente revierte una transacción real en el proveedor de pagos.

Ejemplo:

```text
Payment provider
      ↓
Payment succeeded

Database
      ↓
Old backup restored
```

Puede producir inconsistencias.

Por eso después de un recovery se deberá reconciliar:

```text
Orders
+
Payments
+
Provider transactions
```

---

# 34. Webhooks After Recovery

Después de un restore:

```text
Webhook events
```

pueden necesitar reprocesamiento.

La estrategia debe utilizar:

```text
Idempotency
+
Event IDs
+
Provider reconciliation
```

para evitar duplicados.

---

# 35. Shipping

Después de recovery deberá verificarse:

```text
Orders
Shipments
Tracking
Provider state
```

Un envío real no debe crearse nuevamente únicamente porque desapareció temporalmente un registro local.

---

# 36. Backup and Cloudinary

Las referencias de imágenes estarán en PostgreSQL.

Ejemplo:

```text
Product
  ↓
image_url
  ↓
Cloudinary
```

Si se restaura PostgreSQL:

```text
Database references
```

deben continuar apuntando a assets existentes.

---

# 37. Backup and Secrets

Los backups de PostgreSQL no deberán contener secretos de infraestructura salvo que formen parte explícita de datos de negocio.

Los secretos deberán recuperarse desde:

```text
Secret Management
```

no desde el backup de la aplicación.

---

# 38. Backup Isolation

Los backups deben estar separados de la aplicación principal.

Idealmente:

```text
Production
    ↓
Backup system
    ↓
Independent storage
```

Un atacante que comprometa la aplicación no debería poder eliminar fácilmente todos los backups.

---

# 39. Immutable Backups

Cuando el proveedor lo permita, evaluar:

```text
Immutable backups
```

o protección contra eliminación durante el período de retención.

Esto aumenta la resiliencia frente a ransomware o credenciales comprometidas.

---

# 40. Backup Monitoring

Se deberá monitorear:

```text
Last successful backup
Backup failures
Backup age
Storage capacity
Restore test status
```

---

# 41. Backup Alert

Debe generarse una alerta si:

```text
No successful backup within expected window
```

Ejemplo:

```text
Expected backup
     ↓
Missing
     ↓
Alert DevOps
```

---

# 42. Backup Ownership

Responsabilidades:

```text
DevOps
→ Backup infrastructure
→ Restore procedure
→ Backup monitoring

Backend
→ Migration compatibility
→ Data integrity

Data Analyst
→ Business data validation when required

Support IT
→ Report affected business operations
```

---

# 43. Recovery Procedure

Procedimiento general:

```text
1. Declare incident
2. Identify scope
3. Stop harmful operations
4. Identify recovery point
5. Select backup
6. Restore isolated database
7. Validate integrity
8. Reconcile external systems
9. Redirect application
10. Run health checks
11. Run smoke tests
12. Monitor
13. Document incident
```

---

# 44. Production Restore

Un restore directo sobre Production requiere aprobación del responsable autorizado.

Antes:

```text
Confirm backup
Confirm target time
Confirm impact
Confirm rollback/recovery plan
```

---

# 45. Data Integrity

Después de recuperación se deberá validar especialmente:

```text
Orders
Inventory
Payments
Customers
Products
Returns
```

---

# 46. Reconciliation

Cuando existan sistemas externos:

```text
Database
   ↔
Payment Provider

Database
   ↔
Shipping Provider

Database
   ↔
Cloudinary
```

se deberá realizar reconciliación cuando corresponda.

---

# 47. Disaster Recovery Dependency

Este documento define backups y recuperación.

Los incidentes completos de infraestructura se gestionarán mediante:

```text
disaster-recovery.md
```

---

# 48. Backup Checklist

## Production

```text
[ ] Automated backups enabled
[ ] Retention configured
[ ] Encryption enabled
[ ] Access restricted
[ ] Backup monitoring
[ ] Backup failure alert
[ ] Restore procedure documented
[ ] Restore tested
[ ] RPO defined
[ ] RTO defined
```

## Staging

```text
[ ] Automated backup or provider protection
[ ] Recovery procedure
[ ] Separate database
```

---

# 49. Recovery Checklist

```text
[ ] Incident declared
[ ] Scope identified
[ ] Recovery point selected
[ ] Backup verified
[ ] Restore performed
[ ] Data integrity checked
[ ] External systems reconciled
[ ] Application validated
[ ] Health check passed
[ ] Smoke tests passed
[ ] Monitoring normal
[ ] Incident documented
```

---

# 50. Regla final

> El objetivo de un backup no es tener una copia; es poder recuperar el negocio.

La estrategia de NORTE debe garantizar:

```text
Backup
   +
Restore
   +
Validation
   +
Reconciliation
```

Solo entonces podemos considerar que los datos están realmente protegidos.
