# NORTE — Logging

## 1. Propósito

Este documento define la estrategia de logging de NORTE.

Los logs deben permitir:

```text
Detectar
Entender
Correlacionar
Investigar
Resolver
```

incidentes técnicos y de negocio sin exponer información sensible.

---

# 2. Principios

Los logs deberán ser:

```text
Útiles
Estructurados
Consistentes
Consultables
Sanitizados
```

No se debe registrar información únicamente porque "puede ser útil algún día".

---

# 3. Arquitectura

```text
Next.js
   │
   ▼
Vercel Logs
   │
   │
Django
   │
   ▼
Railway Logs
   │
   ▼
Structured Logs
   │
   ├── Errors
   ├── Warnings
   ├── Info
   └── Audit events
```

PostgreSQL deberá registrar únicamente logs propios del proveedor o diagnósticos necesarios.

---

# 4. Log Levels

Se utilizarán inicialmente:

```text
DEBUG
INFO
WARNING
ERROR
CRITICAL
```

---

# 5. DEBUG

Uso:

```text
Development
Testing
Troubleshooting temporal
```

No deberá utilizarse indiscriminadamente en Production.

Ejemplo:

```text
DEBUG: Cart validation started
```

---

# 6. INFO

Eventos normales relevantes:

```text
Application started
Application stopped
Order created
Payment processed
Webhook processed
Deployment started
```

No debe convertirse en un log de cada línea de ejecución.

---

# 7. WARNING

Situaciones anómalas que no necesariamente representan una falla:

```text
Retry triggered
Slow external API
Unexpected but recoverable state
Deprecated configuration
```

---

# 8. ERROR

Errores que impiden completar una operación:

```text
Database query failed
Payment request failed
External API failed
Unexpected application exception
```

---

# 9. CRITICAL

Problemas que requieren intervención inmediata:

```text
Database unavailable
Application unable to start
Critical payment failure
Severe infrastructure failure
Data corruption detected
```

---

# 10. Structured Logging

Se recomienda utilizar logs estructurados en JSON en backend.

Ejemplo conceptual:

```json
{
  "timestamp": "2026-08-09T12:00:00Z",
  "level": "ERROR",
  "service": "api",
  "environment": "production",
  "event": "payment_failed",
  "request_id": "req_123",
  "order_id": "ord_456",
  "error_code": "PAYMENT_PROVIDER_ERROR"
}
```

Evitar:

```text
Payment failed for order 123 because...
```

como único formato de información operativa.

---

# 11. Required Fields

Los logs relevantes deberían incluir cuando estén disponibles:

```text
timestamp
level
service
environment
event
request_id
```

Campos adicionales:

```text
user_id
order_id
payment_id
webhook_id
duration_ms
error_code
```

solo cuando sean necesarios y seguros.

---

# 12. Correlation ID

Las solicitudes deberán evolucionar hacia el uso de:

```text
X-Request-ID
```

Ejemplo:

```text
Client
  ↓
X-Request-ID: req_123
  ↓
Django
  ↓
Service
  ↓
Payment Provider
```

Esto permite correlacionar logs relacionados.

---

# 13. Generación del Request ID

Si el cliente proporciona un ID válido:

```text
Use it
```

Si no:

```text
Generate ID
```

El ID debe ser:

- Único.
- No sensible.
- Adecuado para logs.

---

# 14. Request Logging

No registrar automáticamente todos los detalles de cada request.

Registrar como mínimo:

```text
method
path
status_code
duration_ms
request_id
```

Ejemplo:

```json
{
  "event": "http_request",
  "method": "POST",
  "path": "/api/v1/orders/",
  "status_code": 201,
  "duration_ms": 145,
  "request_id": "req_123"
}
```

---

# 15. Sensitive Request Data

Nunca registrar:

```text
Authorization headers
Session cookies
Passwords
Payment card data
CVV
API keys
Tokens
Secrets
```

---

# 16. Request Body

No registrar bodies completos por defecto.

Especialmente para:

```text
Login
Checkout
Payment
Customer data
```

Si se necesita información para debugging, registrar únicamente campos sanitizados.

---

# 17. Response Logging

No registrar respuestas completas por defecto.

Especialmente:

```text
Authentication responses
Customer information
Payment data
Session data
```

---

# 18. User Identification

Cuando sea necesario identificar un usuario:

```text
user_id
```

puede registrarse si no constituye información sensible innecesaria.

No registrar:

```text
password
password hash
session token
authentication token
```

---

# 19. Order Logging

Las órdenes pueden utilizar identificadores:

```text
order_id
```

Ejemplo:

```json
{
  "event": "order_created",
  "order_id": "ord_123",
  "request_id": "req_456"
}
```

No registrar toda la información personal del comprador.

---

# 20. Payment Logging

Los logs de pagos deben ser especialmente cuidadosos.

Permitido:

```text
payment_id
order_id
provider
status
error_code
request_id
```

No permitido:

```text
Card number
CVV
Payment secret
Private key
Authorization token
```

---

# 21. Payment Events

Eventos recomendados:

```text
payment_started
payment_authorized
payment_failed
payment_refunded
payment_webhook_received
payment_webhook_processed
payment_webhook_rejected
```

---

# 22. Webhook Logging

Registrar:

```text
provider
event_id
event_type
request_id
validation_status
processing_status
```

No registrar secretos de firma.

Ejemplo:

```json
{
  "event": "webhook_processed",
  "provider": "payment_provider",
  "event_id": "evt_123",
  "event_type": "payment.updated",
  "status": "processed"
}
```

---

# 23. Idempotency Logging

Cuando un evento duplicado sea detectado:

```text
webhook_duplicate
```

deberá registrarse.

Ejemplo:

```json
{
  "event": "webhook_duplicate",
  "event_id": "evt_123",
  "action": "ignored"
}
```

---

# 24. Inventory Logging

Inventario es crítico.

Registrar eventos como:

```text
stock_reserved
stock_released
stock_decremented
stock_adjusted
stock_validation_failed
negative_stock_prevented
```

Cuando sea relevante:

```text
product_id
variant_id
order_id
quantity
```

---

# 25. Inventory Security

No registrar información que permita manipular inventario mediante logs.

Los logs son evidencia, no mecanismo de autorización.

---

# 26. Admin Actions

Las acciones administrativas importantes deberían generar eventos de auditoría.

Ejemplos:

```text
product_created
product_updated
product_deleted
category_created
inventory_adjusted
order_updated
refund_created
complaint_updated
```

---

# 27. Audit Logging

Debe distinguirse:

```text
Application Log
```

de:

```text
Audit Log
```

Application log:

```text
Technical behavior
```

Audit log:

```text
Who did what and when
```

---

# 28. Audit Fields

Cuando sea necesario:

```text
actor_id
action
resource_type
resource_id
timestamp
request_id
```

Ejemplo:

```json
{
  "event": "admin_action",
  "actor_id": "user_123",
  "action": "product_updated",
  "resource_type": "product",
  "resource_id": "prod_456"
}
```

---

# 29. Audit Data Retention

Los audit logs deberán tener una política de retención definida posteriormente según:

```text
Business requirements
Legal requirements
Storage cost
Security requirements
```

---

# 30. Database Logs

No se debe registrar cada query SQL en Production de forma permanente.

Esto puede:

```text
Generate excessive volume
Increase cost
Expose sensitive data
Reduce signal-to-noise
```

Para troubleshooting se podrá habilitar temporalmente logging más detallado.

---

# 31. Slow Queries

Se recomienda identificar queries lentas mediante:

```text
Database metrics
Slow query logs
EXPLAIN ANALYZE
```

cuando corresponda.

---

# 32. External API Logging

Para proveedores externos registrar:

```text
provider
operation
status
duration_ms
request_id
error_code
```

No registrar:

```text
API keys
Authorization headers
Full sensitive payload
```

---

# 33. Timeouts

Cuando una API externa exceda el timeout:

```json
{
  "event": "external_api_timeout",
  "provider": "shipping_provider",
  "operation": "create_shipment",
  "duration_ms": 5000
}
```

Esto facilita diferenciar:

```text
Application error
```

de:

```text
Provider timeout
```

---

# 34. Retries

Cuando exista retry:

```text
retry_attempt
```

debe poder identificarse.

Ejemplo:

```json
{
  "event": "external_api_retry",
  "provider": "payment_provider",
  "attempt": 2
}
```

---

# 35. Error Logging

Los errores deberán incluir:

```text
event
error_code
request_id
service
environment
```

Cuando sea seguro:

```text
stack trace
```

Los stack traces no deben enviarse al usuario final.

---

# 36. Exception Handling

Las excepciones inesperadas deberán:

```text
Log
+
Metric
+
Appropriate HTTP response
```

No devolver:

```text
Internal stack trace
```

al cliente.

---

# 37. Error Codes

Se recomienda utilizar códigos internos estables.

Ejemplos:

```text
ORDER_NOT_FOUND
PAYMENT_FAILED
PAYMENT_PROVIDER_TIMEOUT
INVENTORY_INSUFFICIENT
WEBHOOK_INVALID_SIGNATURE
DATABASE_UNAVAILABLE
```

Esto facilita:

```text
Logs
Metrics
Support
Debugging
```

---

# 38. Environment Field

Cada log deberá poder asociarse a:

```text
development
staging
production
```

Nunca mezclar logs de Production y Staging sin identificarlos.

---

# 39. Service Field

Ejemplos:

```text
web
api
worker
```

si en el futuro existen workers.

---

# 40. Version Field

Se recomienda incluir:

```text
version
git_sha
```

cuando sea posible.

Ejemplo:

```json
{
  "service": "api",
  "version": "v1.2.0",
  "git_sha": "a82f31c"
}
```

Esto permite correlacionar errores con deployments.

---

# 41. Startup Logs

Al iniciar Django, registrar:

```text
service
environment
version
startup
```

No registrar secretos.

Ejemplo:

```json
{
  "event": "application_started",
  "service": "api",
  "environment": "production",
  "git_sha": "a82f31c"
}
```

---

# 42. Shutdown Logs

Cuando sea posible:

```text
application_shutdown
```

Esto facilita distinguir:

```text
Expected shutdown
```

de:

```text
Crash
```

---

# 43. Crash Detection

Un proceso que termina inesperadamente deberá poder identificarse mediante:

```text
Container logs
Railway status
Monitoring alerts
```

---

# 44. Frontend Logging

Next.js deberá distinguir entre:

```text
Server-side logs
Client-side errors
```

No registrar secretos en browser console.

---

# 45. Client Error Reporting

Los errores del navegador podrán evolucionar hacia una herramienta de error tracking.

Ejemplos posibles:

```text
Sentry
Datadog
Otro APM
```

La herramienta definitiva queda pendiente.

---

# 46. PII

Los logs deberán minimizar información personal.

Evitar registrar innecesariamente:

```text
Full name
Email
Phone
Address
Document number
```

Si una información personal es necesaria para debugging, debe evaluarse si puede:

```text
Mask
Hash
Redact
```

---

# 47. Payment Data

Está prohibido registrar:

```text
Full card number
CVV
Card magnetic stripe data
Payment private keys
```

Los logs de pagos deberán utilizar IDs y estados.

---

# 48. Cookies

Nunca registrar:

```text
sessionid
csrftoken
authentication cookies
```

Si una solicitud requiere debugging:

```text
Cookie: [REDACTED]
```

---

# 49. Tokens

Nunca registrar:

```text
JWT
Bearer tokens
API tokens
Refresh tokens
OAuth secrets
```

---

# 50. Log Sanitization

Antes de enviar un log:

```text
Sensitive data
      ↓
Redaction
      ↓
Structured log
```

Ejemplo:

```text
password=********
token=********
```

Preferiblemente, los campos sensibles ni siquiera deberían incluirse.

---

# 51. Log Injection

Los datos controlados por usuarios no deben permitir manipular la estructura de logs.

Ejemplo:

```text
User input
   ↓
Sanitize
   ↓
Structured field
```

No concatenar indiscriminadamente texto controlado por usuario en mensajes de log.

---

# 52. Log Volume

No registrar excesivamente:

```text
Every DB query
Every component render
Every polling request
```

en Production.

Los logs deben mantener una buena relación:

```text
Signal / Noise
```

---

# 53. Log Retention

La retención dependerá de:

```text
Provider
Storage cost
Security
Compliance
Incident investigation needs
```

Se deberá definir una política formal antes de Production.

---

# 54. Log Access

El acceso a logs de Production deberá estar restringido.

Los logs pueden contener:

```text
Order IDs
User IDs
Operational data
Error details
```

Por ello no deben considerarse información pública.

---

# 55. Log Monitoring

Los logs críticos deberán alimentar métricas/alertas.

Ejemplo:

```text
payment_webhook_rejected
        ↓
Metric
        ↓
Threshold
        ↓
Alert
```

---

# 56. Logging y Monitoring

Logging y monitoring trabajan juntos:

```text
Metric
 ↓
"5xx rate increased"
 ↓
Logs
 ↓
"Payment provider timeout"
 ↓
Incident
```

---

# 57. Logging y Support

Soporte IT deberá poder proporcionar:

```text
Order ID
Request ID
Approximate timestamp
Error message/code
```

sin tener acceso a secretos.

---

# 58. Request ID para soporte

Ejemplo:

```text
Customer reports checkout failure
       ↓
Support gets Order ID
       ↓
Find request_id
       ↓
Search logs
       ↓
Identify failure
```

Esto reduce tiempos de diagnóstico.

---

# 59. Production Logging Checklist

```text
[ ] Structured logs
[ ] Request ID
[ ] Environment
[ ] Service
[ ] Git SHA
[ ] Error codes
[ ] No secrets
[ ] No passwords
[ ] No payment card data
[ ] No session cookies
[ ] PII minimized
[ ] Critical events logged
```

---

# 60. Regla final

> Los logs deben contar la historia técnica de lo que ocurrió sin convertirse en una copia de los datos privados de los usuarios.

La estrategia de NORTE será:

```text
Structured
+
Correlated
+
Sanitized
+
Actionable
```

y deberá evolucionar junto con la complejidad real de la plataforma.
