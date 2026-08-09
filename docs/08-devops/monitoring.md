# NORTE — Monitoring

## 1. Propósito

Este documento define la estrategia inicial de observabilidad y monitoreo de NORTE.

El objetivo es detectar problemas antes de que se conviertan en incidentes para los clientes y permitir que el equipo pueda responder con información suficiente.

La estrategia prioriza:

```text
Disponibilidad
+
Errores
+
Latencia
+
Recursos
+
Base de datos
+
Deployments
+
Integraciones críticas
```

No se implementará observabilidad compleja sin una necesidad real.

---

# 2. Principios

El monitoreo debe responder rápidamente:

```text
¿Está funcionando?
¿Está funcionando correctamente?
¿Está funcionando lentamente?
¿Qué está fallando?
¿Cuándo comenzó?
¿Qué deployment lo provocó?
¿Qué usuarios/operaciones están afectados?
```

---

# 3. Arquitectura de observabilidad

```text
                    NORTE
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
      Vercel        Railway       PostgreSQL
        │             │             │
        ▼             ▼             ▼
     Frontend       Django       Database
        │             │             │
        └─────────────┼─────────────┘
                      ▼
                  Monitoring
                      │
              ┌───────┴───────┐
              ▼               ▼
           Metrics           Alerts
              │               │
              └───────┬───────┘
                      ▼
                  Team / Incident
```

---

# 4. Componentes monitoreados

Como mínimo:

```text
Next.js / Vercel
Django / Railway
PostgreSQL
Docker container
External APIs
Deployments
```

---

# 5. Frontend Monitoring

Se deberán observar:

```text
Availability
Response time
Build failures
Deployment status
Runtime errors
Client-side errors
```

La disponibilidad del frontend deberá poder comprobarse mediante una URL pública.

---

# 6. Backend Monitoring

Django deberá monitorear:

```text
Availability
HTTP status codes
5xx rate
4xx rate
Latency
Request volume
Container status
Memory
CPU
Database connectivity
```

---

# 7. Health Check

El backend deberá proporcionar:

```text
GET /health/
```

Respuesta esperada:

```text
HTTP 200
```

El endpoint debe ser rápido y no ejecutar lógica de negocio pesada.

---

# 8. Liveness

Opcionalmente:

```text
GET /health/live
```

Indica:

```text
Process is running
```

No debería depender de servicios externos.

---

# 9. Readiness

Opcionalmente:

```text
GET /health/ready
```

Puede validar:

```text
Application
+
Database
+
Critical dependencies
```

La decisión de qué dependencias incluir debe evitar falsos positivos o falsos negativos.

---

# 10. HTTP Metrics

Se deberán observar:

```text
Request count
Response status
Response time
Error rate
```

Especial atención a:

```text
2xx
3xx
4xx
5xx
```

---

# 11. Error Rate

La métrica más importante inicialmente será el porcentaje de errores.

Ejemplo:

```text
5xx rate
```

Un aumento repentino puede indicar:

```text
Bad deployment
Database failure
External provider failure
Application bug
Configuration error
```

---

# 12. Latency

Se deberá observar:

```text
Average latency
p95 latency
p99 latency
```

Cuando sea posible.

No depender únicamente del promedio porque puede ocultar solicitudes extremadamente lentas.

---

# 13. Request Volume

Observar:

```text
Requests per minute
Requests per endpoint
Traffic changes
```

Un incremento repentino puede ser:

```text
Marketing campaign
Traffic spike
Bot traffic
Abuse
Application issue
```

---

# 14. Database Monitoring

PostgreSQL deberá monitorearse especialmente.

Métricas iniciales:

```text
Connections
CPU
Memory
Storage
Query latency
Locks
Errors
Connection saturation
```

---

# 15. Database Connections

Un problema crítico:

```text
Connection pool exhausted
```

Puede causar:

```text
Requests failing
High latency
Timeouts
```

El backend deberá utilizar una configuración de conexiones adecuada.

---

# 16. Database Storage

Se deberá vigilar:

```text
Used storage
Free storage
Growth rate
```

Especialmente porque NORTE tendrá:

```text
Orders
Products
Inventory
Customers
Complaints
Returns
```

---

# 17. Database Query Performance

Se deberán investigar queries lentas mediante:

```text
EXPLAIN
EXPLAIN ANALYZE
```

cuando corresponda.

No se debe agregar un índice únicamente porque una query fue lenta una vez.

Debe evaluarse:

```text
Query
Cardinality
Execution plan
Write overhead
Index selectivity
```

---

# 18. Inventory Monitoring

Inventario es un dominio crítico.

Se recomienda observar:

```text
Stock anomalies
Negative stock attempts
Reservation failures
Concurrency errors
Order/inventory inconsistencies
```

Una alerta de inventario no necesariamente significa una falla técnica; también puede indicar un problema de negocio.

---

# 19. Orders Monitoring

Monitorear:

```text
Orders created
Orders failed
Orders cancelled
Orders pending
```

Una caída abrupta de órdenes puede ser una señal de:

```text
Checkout failure
Payment failure
Frontend issue
API issue
Traffic change
```

---

# 20. Checkout Monitoring

El checkout es uno de los flujos más importantes de NORTE.

Debe observarse:

```text
Cart creation
Checkout attempts
Order creation
Payment attempts
Payment success
Payment failure
```

La métrica más importante será el ratio:

```text
Successful checkouts
/
Checkout attempts
```

---

# 21. Payments Monitoring

Pagos requieren monitoreo reforzado.

Observar:

```text
Payment attempts
Successful payments
Failed payments
Webhook events
Webhook failures
Refunds
```

---

# 22. Payment Webhooks

Los webhooks deberán monitorear:

```text
Received
Validated
Processed
Duplicated
Failed
Retried
```

Especialmente:

```text
Webhook received
     ↓
Signature valid
     ↓
Idempotency
     ↓
Business operation
```

---

# 23. Shipping Monitoring

Cuando exista integración de envíos:

```text
Shipment creation
Shipment errors
Tracking updates
Webhook failures
Provider latency
```

---

# 24. Cloudinary Monitoring

Observar cuando sea posible:

```text
Upload failures
API errors
Transformation failures
Quota usage
```

Una caída de Cloudinary no debería necesariamente impedir consultar productos existentes si sus referencias ya están almacenadas.

---

# 25. External Dependencies

Cada integración externa deberá tener:

```text
Timeout
Retry strategy
Error handling
Monitoring
```

No se debe permitir que una API externa lenta bloquee indefinidamente Django.

---

# 26. Timeouts

Toda integración externa debe tener timeout.

Ejemplo conceptual:

```text
Payment API
   ↓
Timeout
   ↓
Failure handled
```

Nunca:

```text
External API
   ↓
Wait indefinitely
```

---

# 27. Retries

Los retries deberán aplicarse únicamente cuando tenga sentido.

No reintentar automáticamente operaciones no idempotentes sin protección.

Especialmente:

```text
Payments
Orders
Inventory
```

---

# 28. Idempotency Monitoring

Los flujos críticos deberán permitir detectar duplicados.

Ejemplo:

```text
Payment webhook
   ↓
Same event twice
   ↓
Second event ignored
```

Esto deberá poder observarse mediante logs o métricas.

---

# 29. Deployment Monitoring

Cada deployment deberá registrar:

```text
Version
Commit SHA
Environment
Start time
End time
Status
```

Después del deployment se deberá comparar:

```text
Before
vs
After
```

en:

```text
Errors
Latency
Traffic
```

---

# 30. Deployment Regression

Una señal de regresión puede ser:

```text
Deployment
   ↓
5xx ↑
Latency ↑
Checkout success ↓
```

El equipo deberá correlacionar estas métricas con el deployment.

---

# 31. Alerts

Las alertas deberán diseñarse para problemas accionables.

Evitar alertas que no requieran intervención.

Una alerta debe responder:

```text
¿Qué pasó?
¿Por qué importa?
¿Qué debería hacer el equipo?
```

---

# 32. Alert Severity

Se recomienda:

```text
P1 — Critical
P2 — High
P3 — Medium
P4 — Low
```

---

# 33. P1 — Critical

Ejemplos:

```text
Production unavailable
Database unavailable
Payment processing broadly unavailable
Severe data corruption
Authentication unavailable
```

Debe activar respuesta inmediata.

---

# 34. P2 — High

Ejemplos:

```text
High 5xx rate
Checkout degraded
Inventory synchronization failures
Major external provider failure
```

Requiere atención prioritaria.

---

# 35. P3 — Medium

Ejemplos:

```text
Elevated latency
Non-critical endpoint errors
Some failed notifications
Minor integration degradation
```

Se investiga durante horario operativo según impacto.

---

# 36. P4 — Low

Ejemplos:

```text
Non-critical warnings
Capacity trends
Low-priority anomalies
```

No debería generar una respuesta urgente.

---

# 37. Alert Thresholds

Los valores exactos deberán definirse después de observar el comportamiento real de NORTE.

No establecer thresholds arbitrarios antes de tener baseline.

Primero:

```text
Measure
 ↓
Establish baseline
 ↓
Define threshold
 ↓
Alert
```

---

# 38. Initial Alert Set

Inicialmente se recomienda alertar sobre:

```text
Backend unavailable
High 5xx rate
Database unavailable
High database connection usage
Critical deployment failure
Payment webhook failure spike
Critical payment failure spike
```

---

# 39. Uptime Monitoring

Debe existir un mecanismo para comprobar:

```text
Frontend availability
Backend availability
```

Ejemplo:

```text
External monitor
     ↓
GET /
     ↓
Expected 2xx
```

---

# 40. Synthetic Monitoring

Posteriormente podrá implementarse un flujo sintético:

```text
Open storefront
   ↓
Open product
   ↓
Add product
   ↓
Reach checkout
```

Sin ejecutar pagos reales.

Esto permite detectar problemas de extremo a extremo.

---

# 41. Logs versus Metrics

Los logs responden:

```text
¿Qué ocurrió?
```

Las métricas responden:

```text
¿Con qué frecuencia ocurre?
```

Ambos deben utilizarse juntos.

---

# 42. Tracing

Distributed tracing no es obligatorio inicialmente.

Podrá incorporarse cuando existan múltiples servicios o integraciones suficientes para justificarlo.

Ejemplo futuro:

```text
Request
 ↓
Next.js
 ↓
Django
 ↓
PostgreSQL
 ↓
Payment Provider
```

---

# 43. Correlation ID

El backend debería evolucionar hacia el uso de un identificador de correlación:

```text
X-Request-ID
```

Esto permite conectar:

```text
Request
 ↓
Logs
 ↓
Database operation
 ↓
External API
```

---

# 44. Business Metrics

No todo monitoreo es infraestructura.

NORTE debe observar métricas de negocio críticas:

```text
Orders
Checkout conversion
Payment success
Returns
Complaints
Inventory
```

---

# 45. Business Anomalies

Ejemplos:

```text
Orders suddenly drop
Payment failures spike
Product stock becomes negative
Returns suddenly increase
```

Estas anomalías pueden requerir investigación aunque todos los servidores estén funcionando.

---

# 46. Monitoring Ownership

Responsabilidades iniciales:

```text
DevOps
→ Infrastructure / platform monitoring

Backend
→ API / application metrics

Data Analyst
→ Business metrics

QA
→ Functional validation

Support IT
→ Customer-impact reports
```

Los incidentes críticos deben involucrar al responsable correspondiente.

---

# 47. Dashboard

Se recomienda mantener dashboards separados:

```text
Infrastructure
Application
Business
```

---

# 48. Infrastructure Dashboard

Debe mostrar:

```text
CPU
Memory
Container status
Database connections
Storage
Deployment status
```

---

# 49. Application Dashboard

Debe mostrar:

```text
Request rate
5xx
4xx
Latency
Endpoint performance
Health checks
```

---

# 50. Business Dashboard

Debe mostrar:

```text
Orders
Revenue
Checkout conversion
Payment success
Returns
Complaints
Inventory anomalies
```

---

# 51. Staging Monitoring

Staging deberá tener monitoreo suficiente para detectar:

```text
Deployment failures
Application errors
Database failures
Integration failures
```

No necesariamente requiere el mismo nivel de alerting que Production.

---

# 52. Production Monitoring

Production deberá tener:

```text
Uptime
Errors
Latency
Database
Deployments
Payments
Orders
Critical integrations
```

---

# 53. Maintenance

El equipo deberá revisar periódicamente:

```text
Alert quality
False positives
False negatives
Dashboard usefulness
Thresholds
Unused alerts
```

---

# 54. Alert Fatigue

Si una alerta ocurre constantemente y nadie actúa:

```text
Alert
 ↓
Ignored
```

esa alerta debe revisarse.

Un sistema de alertas con demasiados falsos positivos pierde valor.

---

# 55. Monitoring Checklist

```text
[ ] Frontend uptime
[ ] Backend health
[ ] Backend 5xx
[ ] Backend latency
[ ] Database availability
[ ] Database connections
[ ] Database storage
[ ] Deployment status
[ ] Payment monitoring
[ ] Webhook monitoring
[ ] Order monitoring
[ ] Inventory anomaly monitoring
[ ] Critical alerts
```

---

# 56. Evolución

La observabilidad podrá evolucionar:

```text
Nivel 1
Health Checks
Metrics
Logs
Alerts

      ↓

Nivel 2
Business Metrics
Dashboards
Synthetic Monitoring

      ↓

Nivel 3
Distributed Tracing
APM
Advanced Anomaly Detection
```

No se debe implementar Nivel 3 antes de necesitarlo.

---

# 57. Regla final

> El objetivo del monitoring no es acumular métricas; es reducir el tiempo necesario para detectar, entender y resolver problemas.

La pregunta principal siempre será:

```text
¿Qué información necesita el equipo
cuando Production falla a las 2:00 AM?
```

Si el sistema puede responder esa pregunta rápidamente, la observabilidad está cumpliendo su propósito.
