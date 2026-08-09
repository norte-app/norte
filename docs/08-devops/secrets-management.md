# NORTE — Secrets Management

## 1. Propósito

Este documento define cómo se crean, almacenan, utilizan, rotan y revocan secretos en NORTE.

El objetivo es impedir que credenciales sensibles lleguen a:

```text
Git
Docker Images
Frontend
Logs
Issues
Pull Requests
Documentation
```

---

# 2. Qué consideramos secreto

Son secretos, entre otros:

```text
Django SECRET_KEY
DATABASE_URL
Database passwords
Cloudinary API Secret
Payment private keys
Shipping API keys
Email provider credentials
Webhook signing secrets
GitHub tokens
Railway tokens
Vercel tokens
```

No todos los valores de configuración son secretos.

Ejemplo:

```text
NEXT_PUBLIC_API_URL
```

es configuración pública y puede llegar al navegador.

---

# 3. Regla fundamental

> Si una credencial permite autenticarse, modificar recursos, acceder a datos privados o ejecutar operaciones privilegiadas, debe tratarse como secreto.

---

# 4. Principio de mínimo privilegio

Cada secreto deberá tener únicamente los permisos necesarios.

Ejemplo:

```text
Development API key
    ↓
Development resources only
```

No:

```text
Development API key
    ↓
Production resources
```

---

# 5. Separación por ambiente

Los secretos deben estar separados:

```text
Development
Staging
Production
```

Nunca reutilizar una credencial de Production en Development.

---

# 6. Development Secrets

Los secretos locales podrán almacenarse mediante archivos ignorados por Git:

```text
apps/api/.env
apps/web/.env.local
```

Ejemplo:

```env
SECRET_KEY=local-development-secret
DATABASE_URL=postgresql://...
```

Estos archivos nunca deben entrar al repositorio.

---

# 7. `.env.example`

El repositorio deberá incluir ejemplos sin valores sensibles.

Ejemplo:

```env
SECRET_KEY=
DATABASE_URL=
CLOUDINARY_URL=
PAYMENT_PROVIDER_KEY=
```

El archivo debe documentar:

```text
Variable
Purpose
Required/Optional
Environment
```

sin contener secretos reales.

---

# 8. Gitignore

El repositorio deberá ignorar:

```text
.env
.env.*
!.env.example
```

También deberán ignorarse variantes locales que puedan contener credenciales.

---

# 9. Git History

Si un secreto se commitea accidentalmente:

> No basta con eliminarlo en un commit posterior.

El secreto deberá considerarse comprometido.

Procedimiento:

```text
Secret exposed
     ↓
Revoke
     ↓
Rotate
     ↓
Remove from history if required
     ↓
Investigate
```

---

# 10. Secret Rotation

Los secretos críticos deberán poder rotarse sin modificar el código.

Ejemplo:

```text
Old Secret
    ↓
Create New Secret
    ↓
Deploy New Configuration
    ↓
Validate
    ↓
Revoke Old Secret
```

---

# 11. Rotación de emergencia

Si un secreto de Production se expone:

```text
1. Revoke compromised credential
2. Generate replacement
3. Update environment
4. Deploy
5. Validate
6. Review logs
7. Investigate exposure
```

La prioridad es invalidar rápidamente el secreto comprometido.

---

# 12. GitHub Secrets

GitHub Actions utilizará:

```text
Repository Secrets
Environment Secrets
```

Para Production se recomienda utilizar:

```text
GitHub Environment: production
```

con protección y aprobaciones.

---

# 13. GitHub Environments

Configuración conceptual:

```text
GitHub
│
├── staging
│   └── staging secrets
│
└── production
    └── production secrets
```

Un workflow de staging no deberá tener acceso innecesario a secretos de production.

---

# 14. Vercel

Las variables del frontend deberán gestionarse mediante Vercel Environment Variables.

Separación:

```text
Development
Preview
Production
```

Ejemplo:

```text
NEXT_PUBLIC_API_URL
```

Cada ambiente debe apuntar al backend correspondiente.

---

# 15. Railway

Las variables del backend deberán gestionarse mediante Railway Variables o el mecanismo de secretos disponible.

Ejemplo:

```text
SECRET_KEY
DATABASE_URL
CLOUDINARY_URL
PAYMENT_PROVIDER_SECRET
WEBHOOK_SECRET
```

No incluirlas en el Dockerfile.

---

# 16. Docker

Los secretos no deberán incluirse durante el build.

Incorrecto:

```dockerfile
ENV DATABASE_URL=...
```

Correcto:

```text
Docker Image
     ↓
Runtime environment
     ↓
Secret
```

La imagen debe ser segura incluso si alguien obtiene acceso al artefacto.

---

# 17. Build-time vs Runtime

Debe distinguirse:

```text
Build-time configuration
```

de:

```text
Runtime secrets
```

Los secretos de backend deberán proporcionarse en runtime siempre que sea posible.

---

# 18. Frontend Security

Cualquier variable:

```text
NEXT_PUBLIC_*
```

puede terminar en el navegador.

Por lo tanto:

```text
NEXT_PUBLIC_API_URL
```

es aceptable.

Pero:

```text
NEXT_PUBLIC_DATABASE_PASSWORD
NEXT_PUBLIC_PAYMENT_PRIVATE_KEY
NEXT_PUBLIC_CLOUDINARY_API_SECRET
```

está prohibido.

---

# 19. Backend Security

Los secretos privados deben permanecer en Django.

Ejemplo:

```text
DATABASE_URL
SECRET_KEY
PAYMENT_PRIVATE_KEY
WEBHOOK_SECRET
CLOUDINARY_API_SECRET
```

Nunca deben enviarse al frontend.

---

# 20. Database Credentials

La credencial de PostgreSQL debe:

- Ser independiente por ambiente.
- Tener permisos mínimos.
- No aparecer en Git.
- No aparecer en logs.
- Poder rotarse.

---

# 21. Django SECRET_KEY

`SECRET_KEY` será diferente en:

```text
Development
Staging
Production
```

Production deberá utilizar un valor generado criptográficamente seguro.

Nunca:

```text
SECRET_KEY="django-insecure..."
```

en Production.

---

# 22. Cloudinary

Cloudinary normalmente utiliza credenciales como:

```text
Cloud name
API key
API secret
```

El `API secret` es confidencial.

El backend será responsable de operaciones privilegiadas.

---

# 23. Payments

Los secretos de pagos serán considerados críticos.

Ejemplo:

```text
PAYMENT_PRIVATE_KEY
WEBHOOK_SECRET
```

No deberán exponerse al navegador.

Las credenciales de sandbox y production deben estar separadas.

---

# 24. Shipping

Las API keys del proveedor de envíos deberán mantenerse exclusivamente en backend.

Ejemplo:

```text
SHIPPING_API_KEY
SHIPPING_WEBHOOK_SECRET
```

---

# 25. Email

Las credenciales del proveedor de email también deberán permanecer en backend.

No incluir:

```text
EMAIL_API_KEY
SMTP_PASSWORD
```

en variables públicas.

---

# 26. Webhooks

Los webhooks deben utilizar secretos de firma cuando el proveedor lo soporte.

Ejemplo:

```text
WEBHOOK_SECRET
```

El backend deberá validar la autenticidad del webhook antes de procesar eventos.

---

# 27. Sessions

Como NORTE utiliza Django Sessions, las claves relacionadas con:

```text
Django session signing
CSRF
Secret key
```

deben estar protegidas.

Production deberá utilizar HTTPS y cookies configuradas de forma segura.

---

# 28. Secret Naming

Los nombres deben ser claros y consistentes.

Ejemplo:

```text
DATABASE_URL
CLOUDINARY_URL
PAYMENT_PROVIDER_SECRET
PAYMENT_WEBHOOK_SECRET
SHIPPING_PROVIDER_API_KEY
EMAIL_PROVIDER_API_KEY
```

Evitar nombres ambiguos:

```text
KEY
TOKEN
SECRET
PASSWORD
```

sin contexto.

---

# 29. No duplicar secretos

No almacenar el mismo secreto en múltiples sistemas sin necesidad.

Ejemplo incorrecto:

```text
GitHub
+
Vercel
+
Railway
+
.env
+
Dockerfile
```

para la misma credencial.

La fuente de verdad debe ser clara.

---

# 30. Secret Exposure en Logs

Nunca hacer:

```python
logger.info(settings.DATABASE_URL)
```

ni:

```python
print(payment_secret)
```

Los logs deben excluir:

```text
Passwords
Tokens
API keys
Session secrets
Authorization headers
Payment credentials
```

---

# 31. HTTP Authorization

No registrar headers completos:

```text
Authorization: Bearer ...
```

Si es necesario registrar una solicitud:

```text
Authorization: [REDACTED]
```

---

# 32. Error Messages

Los errores enviados al cliente no deben revelar secretos ni detalles internos sensibles.

Evitar:

```text
Database connection failed:
postgresql://user:password@host...
```

Preferir:

```text
Database connection failed
```

Los detalles internos deberán permanecer en logs seguros y sanitizados.

---

# 33. Pull Requests

Nunca colocar secretos en:

```text
PR description
PR comments
Screenshots
Code snippets
Test fixtures
```

Si una prueba requiere credenciales, deberá utilizar secrets de CI o mocks.

---

# 34. Tests

Los tests no deben depender de secretos de Production.

Preferir:

```text
Mock
Fixture
Sandbox credentials
CI test secrets
```

---

# 35. Local Development

No compartir:

```text
.env
```

por:

```text
Slack
WhatsApp
Email
GitHub
```

Cada desarrollador deberá tener sus propias credenciales de desarrollo cuando sea posible.

---

# 36. Production Access

El acceso a secretos de Production deberá limitarse al personal autorizado.

No todos los desarrolladores necesitan acceso a:

```text
Payment Production Secret
Database Production Password
Railway Production Variables
```

---

# 37. Access Review

Los permisos deberán revisarse periódicamente.

Cuando un integrante:

```text
Changes role
Leaves team
No longer needs access
```

se deberá retirar el acceso correspondiente.

---

# 38. Offboarding

Cuando una persona abandona el proyecto:

```text
Revoke GitHub access
Revoke infrastructure access
Revoke database access
Revoke provider access
Rotate shared secrets when required
```

Las credenciales individuales deben poder revocarse sin afectar a todo el sistema.

---

# 39. Service Accounts

Cuando sea posible, los servicios deberán utilizar identidades específicas.

Ejemplo:

```text
GitHub Actions
Railway
Vercel
Monitoring
```

Evitar compartir una cuenta personal para automatizaciones críticas.

---

# 40. CI/CD Secrets

GitHub Actions deberá recibir únicamente los secretos necesarios para cada job.

Ejemplo:

```text
Frontend deployment
    ↓
Vercel credentials

Backend deployment
    ↓
Railway credentials

Database migration
    ↓
Database credentials
```

No proporcionar todos los secretos a todos los jobs.

---

# 41. Environment Protection

Production secrets deberán estar vinculados al environment:

```text
production
```

y protegidos mediante:

```text
Required reviewers
Deployment rules
Access restrictions
```

cuando sea posible.

---

# 42. Secret Rotation Schedule

Los secretos deben poder rotarse.

La frecuencia exacta dependerá del proveedor y riesgo.

Especial atención a:

```text
Payment
Database
Cloudinary
Email
Shipping
GitHub
Railway
Vercel
```

---

# 43. Compromiso de proveedor externo

Si un proveedor informa una filtración:

```text
Provider Incident
      ↓
Identify affected credentials
      ↓
Rotate
      ↓
Validate integrations
      ↓
Monitor
```

---

# 44. Secret Inventory

Se recomienda mantener un inventario de secretos sin almacenar sus valores.

Ejemplo:

| Secret            | Environment  | Owner   | Provider         | Rotation |
| ----------------- | ------------ | ------- | ---------------- | -------- |
| Django SECRET_KEY | All          | Backend | Railway          | Manual   |
| DATABASE_URL      | All          | DevOps  | DB Provider      | Manual   |
| Cloudinary Secret | All          | Backend | Cloudinary       | Provider |
| Payment Secret    | Staging/Prod | Backend | Payment Provider | Provider |
| Railway Token     | CI           | DevOps  | Railway          | Periodic |
| Vercel Token      | CI           | DevOps  | Vercel           | Periodic |

Nunca registrar el valor del secreto en este inventario.

---

# 45. Secret Naming Matrix

| Purpose       | Development  | Staging        | Production     |
| ------------- | ------------ | -------------- | -------------- |
| Django secret | Local        | GitHub/Railway | GitHub/Railway |
| Database      | Local        | Managed DB     | Managed DB     |
| Cloudinary    | Dev          | Staging        | Production     |
| Payment       | Sandbox      | Sandbox        | Real           |
| Shipping      | Mock/Sandbox | Sandbox        | Real           |
| Email         | Test         | Staging        | Real           |

---

# 46. Secrets y Docker Image

Una imagen Docker debe poder compartirse dentro de la infraestructura sin contener:

```text
Passwords
Tokens
Private keys
Production URLs with credentials
```

La imagen contiene software.

El entorno proporciona secretos.

---

# 47. Secrets y backups

Los backups de configuración que incluyan secretos deberán estar protegidos.

No exportar secretos a:

```text
CSV
Markdown
Logs
Git
Shared drives
```

sin controles adecuados.

---

# 48. Secret Incident

Si se detecta una filtración:

```text
1. Stop exposure
2. Revoke credential
3. Rotate
4. Deploy replacement
5. Validate
6. Review logs
7. Identify scope
8. Document incident
```

Si existe sospecha de acceso no autorizado, deberá activarse:

```text
incident-response.md
```

---

# 49. Checklist

## Development

```text
[ ] .env ignored
[ ] .env.example available
[ ] No production credentials
[ ] Local credentials isolated
```

## Staging

```text
[ ] Separate secrets
[ ] Sandbox integrations
[ ] No production payment keys
[ ] No production database credentials
```

## Production

```text
[ ] Secrets stored securely
[ ] Access restricted
[ ] No secrets in Git
[ ] No secrets in Docker image
[ ] Rotation possible
[ ] Audit access
```

---

# 50. Regla final

> Los secretos no forman parte del código. El código debe saber qué secreto necesita, pero nunca debe conocer su valor.

La arquitectura objetivo es:

```text
Code
  ↓
Configuration
  ↓
Secret Manager / Platform Secrets
  ↓
Runtime
```

Nunca:

```text
Code
  ↓
Hardcoded Secret
```
