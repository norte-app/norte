# NORTE — Environments

## 1. Propósito

Este documento define los ambientes oficiales de NORTE y las reglas que separan cada uno.

NORTE tendrá tres ambientes:

```text
Development
     ↓
Staging
     ↓
Production
```

Cada ambiente tendrá:

- Código.
- Variables de entorno.
- Base de datos.
- Credenciales.
- Servicios externos.
- Objetivos.
- Nivel de acceso.
- Reglas de deployment.

---

# 2. Principio de aislamiento

Los ambientes deben considerarse sistemas independientes.

No se deberán compartir accidentalmente:

```text
Production Database
Production Secrets
Production Payment Credentials
Production Customer Data
Production Cloudinary Assets
```

entre ambientes.

---

# 3. Development

Development es el ambiente utilizado por los desarrolladores.

Objetivo:

```text
Implement
Experiment
Debug
Test
```

No representa necesariamente el estado exacto de producción.

---

# 4. Development Architecture

```text
Developer Machine
│
├── Next.js
│
├── Django
│
└── Docker
      │
      └── PostgreSQL
```

Servicios externos:

```text
Cloudinary → Development configuration
Payments   → Sandbox
Shipping   → Mock/Sandbox
Email      → Test provider
```

---

# 5. Development Database

Cada desarrollador deberá utilizar una base de datos local.

Preferentemente:

```text
PostgreSQL
   ↓
Docker
```

No utilizar staging como base de datos personal de desarrollo.

---

# 6. Development Secrets

Las credenciales locales deberán:

- Ser independientes.
- Tener permisos mínimos.
- No ser productivas.
- Estar fuera de Git.

Ejemplo:

```text
apps/api/.env
apps/web/.env.local
```

Los archivos reales deberán estar incluidos en `.gitignore`.

---

# 7. Development Authentication

La autenticación administrativa utilizará Django Sessions.

Development deberá permitir probar:

```text
Login
Session
Authenticated API
Logout
```

La configuración de cookies deberá ser específica para localhost.

---

# 8. Development Payments

Los pagos deberán utilizar:

```text
Sandbox / Test mode
```

Nunca:

```text
Production API key
```

---

# 9. Development Email

Los correos deberán dirigirse a:

```text
Test provider
Developer mailbox
Email sink
```

No enviar accidentalmente correos a clientes reales.

---

# 10. Development Shipping

El sistema deberá utilizar:

```text
Mock
o
Sandbox
```

hasta que exista una integración definitiva.

---

# 11. Development Cloudinary

Se recomienda utilizar un espacio/configuración de Cloudinary independiente.

Objetivo:

```text
Development Assets
        ≠
Production Assets
```

---

# 12. Staging

Staging es el ambiente de integración y validación antes de producción.

Representa la rama:

```text
staging
```

en un entorno desplegado.

Su objetivo es:

```text
Integration
QA
Regression
Release Validation
```

---

# 13. Staging Architecture

```text
                  Staging
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
       Vercel                Railway
       Next.js            Django + Docker
                                │
                                ▼
                         Neon (branch staging)
```

---

# 14. Staging Database

Staging tendrá una base independiente:

```text
Neon branch staging
```

Nunca:

```text
Staging
   ↓
Production Database
```

---

# 15. Staging Data

Los datos deberán ser:

- Sintéticos.
- Anonimizados.
- Generados mediante seeds.
- Importados de forma controlada.

No se deberán copiar datos personales reales de producción sin un proceso de anonimización y autorización.

---

# 16. Staging Secrets

Staging tendrá secretos independientes:

```text
DATABASE_URL
SECRET_KEY
CLOUDINARY credentials
PAYMENT sandbox credentials
EMAIL credentials
SHIPPING credentials
```

---

# 17. Staging Payments

Staging deberá utilizar:

```text
Sandbox / Test
```

El objetivo es permitir pruebas completas de:

```text
Payment
Webhook
Refund
Failure
Retry
```

sin mover dinero real.

---

# 18. Staging Email

Los emails deberán utilizar un proveedor/configuración de staging.

Cuando sea posible:

```text
staging email
   ↓
test recipients
```

No enviar comunicaciones reales a clientes.

---

# 19. Staging Shipping

Se utilizará:

```text
Sandbox
Mock
Test account
```

según las capacidades del proveedor seleccionado.

---

# 20. Staging Cloudinary

Staging deberá utilizar una configuración separada de producción cuando sea posible.

Esto evita:

```text
QA upload
   ↓
Production asset library
```

---

# 21. Staging Deployment

La rama principal de staging será:

```text
staging
```

Flujo:

```text
feature/* | fix/*
        ↓
   PR → staging
        ↓
     CI passed
        ↓
      merged
        ↓
Staging deployment
```

---

# 22. Staging QA

QA validará:

```text
Functional requirements
Regression
Critical flows
UI
API
Payments
Orders
Inventory
```

Los problemas encontrados deberán volver al flujo normal de desarrollo.

No se debe modificar manualmente el código directamente en staging.

---

# 23. Production

Production es el ambiente real de NORTE.

Objetivo:

```text
Real customers
Real orders
Real payments
Real inventory
```

Todos los cambios deben estar controlados.

---

# 24. Production Architecture

```text
                    Production
                        │
             ┌──────────┴──────────┐
             ▼                     ▼
          Vercel                Railway
          Next.js           Django + Docker
                                  │
                                  ▼
                          Neon (branch production)
```

Servicios externos:

```text
Cloudinary Production
Payment Provider Production
Shipping Provider Production
Email Provider Production
```

---

# 25. Production Database

Production utilizará una base independiente.

```text
Neon branch production
```

Debe contar con:

- Backups.
- Restore procedure.
- Monitoring.
- Access control.
- Credentials rotation.

Los detalles se definirán en:

```text
backup-recovery.md
```

---

# 26. Production Secrets

Los secretos de producción deberán existir únicamente en mecanismos seguros.

Ejemplos:

```text
GitHub Environment Secrets
Railway Variables
Vercel Environment Variables
Secret Manager
```

No deberán estar:

```text
Git
Docker Image
Logs
Documentation
Issues
Pull Requests
```

---

# 27. Production Payments

Production utilizará credenciales reales.

El acceso deberá estar restringido.

Cambios de:

```text
Payment provider
Payment credentials
Webhook
Refund
Payment status
```

requieren revisión reforzada.

---

# 28. Production Email

Los emails enviados desde production podrán llegar a clientes reales.

Por ello:

- Templates deben estar validados.
- Destinatarios deben ser correctos.
- Secrets deben estar separados.
- Cambios deben pasar staging.

---

# 29. Production Shipping

Production utilizará la configuración real del proveedor de envíos.

Antes de activar una nueva integración:

```text
Development
   ↓
Staging
   ↓
QA
   ↓
Production
```

---

# 30. Production Cloudinary

Production utilizará assets reales.

Debe evitarse mezclar:

```text
Development
Staging
Production
```

---

# 31. Environment Variables

La aplicación deberá leer configuración mediante variables de entorno.

Ejemplo conceptual:

```text
DJANGO_ENV
DEBUG
SECRET_KEY
DATABASE_URL
ALLOWED_HOSTS
CORS_ALLOWED_ORIGINS
CLOUDINARY_URL
PAYMENT_PROVIDER_KEY
SHIPPING_PROVIDER_KEY
EMAIL_PROVIDER_KEY
```

No todos los ambientes tendrán los mismos valores.

---

# 32. Variables públicas del frontend

Las variables que empiecen con:

```text
NEXT_PUBLIC_
```

deberán considerarse públicas.

Nunca almacenar secretos utilizando:

```text
NEXT_PUBLIC_SECRET
NEXT_PUBLIC_API_KEY
NEXT_PUBLIC_PASSWORD
```

Si un valor llega al navegador, debe considerarse potencialmente visible para el usuario.

---

# 33. Backend Secrets

Los secretos deberán permanecer exclusivamente en backend o infraestructura.

Ejemplos:

```text
DATABASE_URL
SECRET_KEY
PAYMENT_PRIVATE_KEY
CLOUDINARY_API_SECRET
EMAIL_API_SECRET
```

---

# 34. Environment Matrix

| Recurso       | Development     | Staging      | Production |
| ------------- | --------------- | ------------ | ---------- |
| Next.js       | Local           | Vercel       | Vercel     |
| Django        | Local/Docker    | Railway      | Railway    |
| PostgreSQL    | Docker          | Neon staging | Neon prod  |
| Payments      | Sandbox         | Sandbox      | Real       |
| Shipping      | Mock/Sandbox    | Sandbox      | Real       |
| Email         | Test            | Test/Staging | Real       |
| Cloudinary    | Dev             | Staging      | Production |
| Debug         | Enabled locally | Disabled     | Disabled   |
| Customer data | Fake            | Synthetic    | Real       |

---

# 35. Debug

Development:

```text
DEBUG=True
```

Staging:

```text
DEBUG=False
```

Production:

```text
DEBUG=False
```

Nunca activar debug en producción.

---

# 36. Django Allowed Hosts

Cada ambiente tendrá hosts explícitos.

Development:

```text
localhost
127.0.0.1
```

Staging:

```text
staging domains
```

Production:

```text
production domains
```

No utilizar:

```text
ALLOWED_HOSTS = ["*"]
```

como configuración permanente.

---

# 37. CORS

Development podrá permitir:

```text
http://localhost:3000
```

Staging deberá permitir únicamente el frontend staging.

Production deberá permitir únicamente los dominios oficiales.

No utilizar:

```text
CORS_ALLOW_ALL_ORIGINS=True
```

como configuración permanente.

---

# 38. Cookies

Las cookies de sesión deberán configurarse según el ambiente.

Se deberá considerar:

```text
Secure
HttpOnly
SameSite
Domain
CSRF
```

Production deberá utilizar configuración segura.

---

# 39. API URLs

Frontend Development:

```text
http://localhost:8000/api/v1/
```

Staging:

```text
https://api.staging.<domain>/api/v1/
```

Production:

```text
https://api.<domain>/api/v1/
```

Los dominios reales serán definidos posteriormente.

---

# 40. Promotion Flow

La promoción oficial será (`docs/03-development/git-workflow.md`):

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

---

# 41. No Promotion Directa

No se permite:

```text
feature/*
    ↓
main
```

para cambios normales.

Tampoco:

```text
local
   ↓
Production
```

sin pasar por CI/CD.

---

# 42. Production Hotfix

Los incidentes críticos usan el mismo flujo. Un hotfix no salta a `main`:

```text
hotfix/* → PR staging → CI passed → merged → PR main → CI passed → merged → prod
```

---

# 43. Environment Access

Acceso recomendado:

```text
Development
→ Todos los desarrolladores

Staging
→ Development team + QA

Production
→ Personal autorizado
```

No todos los integrantes necesitan acceso administrativo directo a producción.

---

# 44. Production Database Access

El acceso directo a production PostgreSQL deberá estar restringido.

Idealmente:

```text
Application
   ↓
Database
```

y para operaciones administrativas:

```text
Authorized DevOps/Admin
   ↓
Controlled Access
   ↓
Database
```

No compartir credenciales de base de datos.

---

# 45. Data Migration Between Environments

No copiar datos de production hacia development sin protección.

Si se requiere:

```text
Production
   ↓
Export
   ↓
Anonymization
   ↓
Validation
   ↓
Staging/Development
```

---

# 46. Environment Drift

Se debe evitar que los ambientes diverjan demasiado.

Ejemplo de problema:

```text
Staging:
Python 3.13

Production:
Python 3.11
```

Los ambientes deben compartir:

```text
Runtime versions
Docker base image
Application architecture
Deployment process
```

Los valores de configuración sí podrán diferir.

---

# 47. Configuration versus Code

Diferencias entre ambientes deberán resolverse preferentemente mediante configuración.

Ejemplo:

```text
PAYMENT_MODE=sandbox
```

versus:

```text
PAYMENT_MODE=production
```

No duplicar la aplicación completa para cada ambiente.

---

# 48. Environment Validation

La aplicación deberá validar variables obligatorias al iniciar.

Ejemplo:

```text
DATABASE_URL missing
   ↓
Application fails fast
```

Es preferible fallar durante startup que descubrir el problema después de recibir tráfico.

---

# 49. Environment Health

Cada ambiente deberá permitir comprobar:

```text
Application
Database
Critical dependencies
```

mediante health checks apropiados.

---

# 50. Environment Checklist

## Development

```text
[ ] Local PostgreSQL
[ ] Local environment variables
[ ] Sandbox payments
[ ] Test email
[ ] Development Cloudinary
[ ] Django running
[ ] Next.js running
```

## Staging

```text
[ ] Separate PostgreSQL
[ ] Separate secrets
[ ] Sandbox integrations
[ ] Vercel deployment
[ ] Railway deployment
[ ] Health checks
[ ] QA access
```

## Production

```text
[ ] Production database
[ ] Production secrets
[ ] Real payment credentials
[ ] Real shipping configuration
[ ] Production email
[ ] Production Cloudinary
[ ] Monitoring
[ ] Backups
[ ] Restricted access
[ ] Rollback strategy
```

---

# 51. Regla final

> Un ambiente debe ser seguro para el propósito que cumple y nunca debe convertirse accidentalmente en una puerta hacia otro ambiente.

La separación fundamental de NORTE es:

```text
Development
     │
     │ controlled promotion
     ▼
Staging
     │
     │ QA + approval
     ▼
Production
```

Cada paso debe ser trazable, reproducible y reversible cuando sea técnicamente posible.
