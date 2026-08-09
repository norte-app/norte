# NORTE — Docker

## 1. Propósito

Este documento define el estándar de Docker utilizado en NORTE.

Docker tendrá dos objetivos principales:

1. Proporcionar un entorno local reproducible.
2. Construir y ejecutar Django de forma consistente en staging y production.

La arquitectura deberá evitar que Docker se convierta en una capa innecesariamente compleja.

---

# 2. Responsabilidades

Docker será responsable de empaquetar:

```text
Django
Python
System dependencies
Python dependencies
Application code
```

PostgreSQL se ejecutará mediante Docker únicamente en desarrollo local.

En staging y production PostgreSQL será un servicio gestionado externo.

---

# 3. Arquitectura Docker

## Development

```text
Docker Compose
      │
      └── PostgreSQL
             │
             ▲
             │
        Django local
             ▲
             │
        Next.js local
```

El backend podrá ejecutarse localmente o mediante container según el flujo de desarrollo.

## Staging / Production

```text
GitHub
   ↓
CI
   ↓
Docker Build
   ↓
Django Image
   ↓
Railway
```

PostgreSQL permanece fuera del stack Docker de Railway.

---

# 4. Ubicación

La infraestructura Docker estará versionada dentro de:

```text
infra/
└── docker/
```

La estructura inicial podrá ser:

```text
infra/
└── docker/
    ├── docker-compose.yml
    └── README.md
```

El `Dockerfile` del backend deberá mantenerse cerca del contexto de la aplicación para facilitar el build.

Propuesta:

```text
apps/
└── api/
    ├── Dockerfile
    ├── .dockerignore
    ├── manage.py
    ├── pyproject.toml
    └── ...
```

---

# 5. Dockerfile del backend

El backend utilizará un Dockerfile optimizado para producción.

Principios:

- Imagen base estable.
- Versiones explícitas.
- Instalación reproducible.
- Multi-stage cuando aporte valor.
- Usuario no-root.
- Sin secretos.
- Imagen final mínima.
- Proceso principal correctamente definido.

---

# 6. Imagen base

No se deberá utilizar:

```dockerfile
FROM python:latest
```

Preferir una versión explícita.

Ejemplo:

```dockerfile
FROM python:3.13-slim
```

La versión definitiva deberá coincidir con la versión oficial de Python definida por el proyecto.

---

# 7. Multi-stage builds

Cuando sea conveniente se podrá utilizar:

```text
Builder
   ↓
Install dependencies
   ↓
Production Image
```

Esto permite evitar que herramientas utilizadas únicamente durante el build terminen en la imagen final.

Ejemplo conceptual:

```text
builder
├── pip
├── build tools
└── dependencies

runtime
├── Python
├── Runtime dependencies
└── Django
```

---

# 8. Dependencias del sistema

Las dependencias del sistema deberán mantenerse al mínimo.

Ejemplo:

```text
libpq
```

si es necesaria para PostgreSQL.

Las herramientas de compilación deberán permanecer únicamente en la etapa donde sean necesarias.

---

# 9. Usuario no-root

El proceso Django no deberá ejecutarse como `root` en production.

Ejemplo conceptual:

```dockerfile
RUN useradd --create-home appuser
USER appuser
```

Esto reduce el impacto potencial de una vulnerabilidad dentro del container.

---

# 10. Working directory

El backend deberá utilizar un directorio consistente.

Ejemplo:

```text
/app
```

Conceptualmente:

```dockerfile
WORKDIR /app
```

---

# 11. `.dockerignore`

El backend deberá tener:

```text
apps/api/.dockerignore
```

Debe excluir como mínimo:

```text
.git
.gitignore
.env
.env.*
.venv
__pycache__
*.pyc
.pytest_cache
.mypy_cache
.coverage
htmlcov
node_modules
dist
build
```

No deben entrar secretos ni artefactos locales en la imagen.

---

# 12. Secrets

Nunca incluir:

```text
SECRET_KEY
DATABASE_URL
API keys
Cloudinary credentials
Payment credentials
Email credentials
```

dentro del Dockerfile.

Incorrecto:

```dockerfile
ENV SECRET_KEY=real-secret
```

Correcto:

```text
Container
   ↓
Runtime Environment
   ↓
Secret
```

---

# 13. Variables de entorno

Django recibirá configuración mediante variables de entorno.

Ejemplo:

```text
DJANGO_SETTINGS_MODULE
SECRET_KEY
DEBUG
DATABASE_URL
ALLOWED_HOSTS
CORS_ALLOWED_ORIGINS
CLOUDINARY_URL
PAYMENT_PROVIDER_KEY
EMAIL_PROVIDER_KEY
```

Los nombres definitivos serán establecidos por la configuración del backend.

---

# 14. Desarrollo local con Docker Compose

Docker Compose se utilizará para servicios de infraestructura.

Ejemplo conceptual:

```yaml
services:
  postgres:
    image: postgres:17
    environment:
      POSTGRES_DB: norte
      POSTGRES_USER: norte
      POSTGRES_PASSWORD: norte
    ports:
      - "5432:5432"
```

La versión concreta de PostgreSQL deberá coincidir con la versión soportada oficialmente por el proyecto.

---

# 15. Volumen PostgreSQL

El desarrollo local deberá utilizar un volumen persistente:

```yaml
volumes:
  postgres_data:
```

Esto evita perder la base cada vez que se detienen los containers.

---

# 16. Red Docker

Los servicios que formen parte de Compose deberán comunicarse mediante la red interna.

Conceptualmente:

```text
Django
  │
  ▼
postgres:5432
```

Desde un container no se debe utilizar:

```text
localhost:5432
```

para acceder a otro container.

Se utilizará el nombre del servicio:

```text
postgres:5432
```

---

# 17. Host versus container

Regla importante:

Desde el host:

```text
localhost:5432
```

Desde otro container:

```text
postgres:5432
```

Esto evita errores frecuentes de conectividad durante desarrollo.

---

# 18. Healthcheck PostgreSQL

El servicio PostgreSQL deberá tener healthcheck cuando Compose lo utilice como dependencia.

Conceptualmente:

```yaml
healthcheck:
  test:
    - CMD-SHELL
    - pg_isready -U norte
```

El objetivo es evitar que Django intente conectarse antes de que PostgreSQL esté listo.

---

# 19. Django startup

Django no deberá depender de que PostgreSQL esté listo únicamente porque el container fue iniciado.

El proceso de deployment deberá considerar:

```text
Container Start
      ↓
Database Availability
      ↓
Migration Strategy
      ↓
Application Start
```

Las migraciones de producción deberán gestionarse explícitamente en CI/CD/deployment.

No se recomienda ejecutar migraciones automáticamente en cada reinicio del container sin una estrategia clara.

---

# 20. Production command

No utilizar:

```bash
python manage.py runserver
```

en producción.

El container de production deberá ejecutar un servidor WSGI/ASGI apropiado para Django.

Ejemplo conceptual:

```text
Gunicorn
   ↓
Django
```

Si se requieren capacidades ASGI:

```text
Uvicorn / Gunicorn
   ↓
Django ASGI
```

La elección definitiva dependerá de las necesidades del proyecto.

---

# 21. Static files

El proceso de producción deberá considerar:

```text
collectstatic
```

Los static files no deberán depender del filesystem efímero del container como almacenamiento permanente.

La estrategia definitiva podrá utilizar:

- WhiteNoise.
- Object Storage.
- CDN.

según las necesidades del proyecto.

---

# 22. Media files

Los archivos de usuarios/productos no deberán almacenarse permanentemente dentro del container.

Para NORTE:

```text
Product Image
   ↓
Cloudinary
```

El container Django únicamente gestionará referencias y operaciones contra Cloudinary.

---

# 23. Logs

Los containers deberán escribir logs a:

```text
stdout
stderr
```

No depender de archivos locales dentro del container para logs de production.

Esto permite que Railway recopile y centralice los logs.

---

# 24. Container lifecycle

El container deberá seguir el principio:

```text
One main process
```

El proceso principal será Django mediante el servidor de aplicación configurado.

No se deberán ejecutar múltiples servicios no relacionados dentro del mismo container.

---

# 25. Port

El backend deberá exponer el puerto definido por el entorno.

En desarrollo:

```text
8000
```

En Railway se deberá respetar el puerto proporcionado por la plataforma cuando corresponda.

La aplicación deberá leer el puerto desde la configuración del entorno si la plataforma lo requiere.

---

# 26. Health endpoint

El backend deberá exponer:

```text
GET /health/
```

Este endpoint servirá para:

- Health checks.
- Deployment verification.
- Monitoring.

No deberá realizar operaciones pesadas.

---

# 27. Docker Compose — desarrollo

La configuración de Compose deberá permitir levantar rápidamente la infraestructura.

Objetivo:

```bash
docker compose up -d
```

Resultado:

```text
PostgreSQL
   ↓
Ready
```

Después:

```bash
python manage.py migrate
python manage.py runserver
```

y:

```bash
pnpm dev
```

para frontend.

---

# 28. Desarrollo completamente containerizado

No será obligatorio inicialmente ejecutar todo dentro de Docker.

Se podrá utilizar:

```text
Next.js → Host
Django  → Host
PostgreSQL → Docker
```

Esto ofrece una experiencia de desarrollo rápida.

Posteriormente podrá habilitarse:

```text
Next.js → Docker
Django  → Docker
PostgreSQL → Docker
```

si el equipo lo considera necesario.

---

# 29. Docker para producción

Django sí se desplegará mediante Docker en Railway.

Flujo:

```text
GitHub
   ↓
GitHub Actions
   ↓
Docker Build
   ↓
Docker Image
   ↓
Railway
   ↓
Django
```

Esto garantiza que la aplicación que se prueba y la que se despliega compartan un artefacto reproducible.

---

# 30. Docker image tagging

Las imágenes deberán poder identificarse.

Ejemplo:

```text
norte-api:<git-sha>
```

o:

```text
norte-api:v1.2.0
```

El SHA de Git es especialmente útil para trazabilidad.

Ejemplo:

```text
norte-api:a82f31c
```

---

# 31. Reproducibilidad

Una imagen debe poder reconstruirse a partir del repositorio.

El build no deberá depender de:

```text
Local files
Local secrets
Developer machine
Undocumented configuration
```

---

# 32. Build context

El contexto Docker deberá limitarse cuando sea posible.

No enviar todo el monorepo si el backend no lo necesita.

Ejemplo conceptual:

```text
docker build
    ↓
apps/api
```

Si el build requiere archivos del monorepo, deberá documentarse explícitamente.

---

# 33. Docker y monorepo

El monorepo seguirá siendo:

```text
norte/
├── apps/
│   ├── web/
│   └── api/
├── packages/
├── infra/
└── docs/
```

Docker no deberá duplicar innecesariamente la estructura del monorepo.

El backend tendrá su propio:

```text
apps/api/Dockerfile
```

mientras que Compose estará en:

```text
infra/docker/
```

---

# 34. Seguridad de imágenes

Las imágenes deberán revisarse periódicamente.

Se recomienda evaluar:

```text
Base image vulnerabilities
Python dependencies
System packages
```

Los resultados críticos deberán tratarse antes de production.

---

# 35. Dependencias

Las dependencias deberán fijarse mediante lockfiles o mecanismos reproducibles.

Python:

```text
pyproject.toml
lockfile / pinned dependencies
```

Node:

```text
pnpm-lock.yaml
```

No depender de instalaciones flotantes.

---

# 36. Cache

Docker BuildKit deberá utilizarse cuando esté disponible para acelerar builds.

Ejemplo conceptual:

```text
Dependency layer
      ↓
Application layer
```

Si cambia únicamente código:

```text
Dependencies cached
      ↓
Fast rebuild
```

---

# 37. Orden del Dockerfile

Se deberá estructurar para aprovechar cache.

Conceptualmente:

```text
FROM
 ↓
System dependencies
 ↓
Dependency manifests
 ↓
Install dependencies
 ↓
Application code
 ↓
Runtime configuration
```

No copiar todo el código antes de instalar dependencias si esto invalida innecesariamente el cache.

---

# 38. No incluir herramientas de desarrollo

La imagen final de producción no deberá contener innecesariamente:

```text
pytest
debuggers
development servers
compilers
test data
source artifacts
```

cuando no sean necesarios en runtime.

---

# 39. Docker Compose y producción

No se deberá utilizar:

```text
docker-compose.yml
```

como mecanismo principal de producción en Railway.

Compose está destinado principalmente a:

```text
Local Development
```

Railway gestionará el container de producción.

---

# 40. Migraciones y Docker

Las migraciones Django forman parte del proceso de release.

No se deberán ejecutar de forma silenciosa en cada container restart.

Flujo recomendado:

```text
Build
 ↓
Deploy
 ↓
Migration step
 ↓
Health Check
 ↓
Traffic
```

La estrategia exacta se definirá en `deployment.md` y `ci-cd.md`.

---

# 41. Rollback de Docker

Un rollback de backend deberá poder volver a una imagen conocida.

Ejemplo:

```text
Current
norte-api:a82f31c

Rollback
norte-api:7b21d4a
```

El rollback de código debe analizarse conjuntamente con las migraciones de base de datos.

---

# 42. Debugging

Para desarrollo:

```bash
docker compose logs
```

Para PostgreSQL:

```bash
docker compose logs postgres
```

Para seguir logs:

```bash
docker compose logs -f postgres
```

En Railway se utilizarán los logs proporcionados por la plataforma.

---

# 43. Limpieza local

Detener:

```bash
docker compose down
```

Detener y eliminar datos:

```bash
docker compose down -v
```

⚠️ `-v` elimina el volumen de PostgreSQL.

---

# 44. Comandos de referencia

## Iniciar PostgreSQL

```bash
docker compose up -d
```

## Ver estado

```bash
docker compose ps
```

## Ver logs

```bash
docker compose logs -f
```

## Detener

```bash
docker compose down
```

## Eliminar datos locales

```bash
docker compose down -v
```

## Construir imagen

```bash
docker build -t norte-api:local apps/api
```

El comando definitivo podrá variar si el contexto de build requiere archivos de la raíz del monorepo.

---

# 45. Checklist Docker

Antes de considerar Docker listo:

```text
[ ] Dockerfile reproducible
[ ] Base image versioned
[ ] .dockerignore
[ ] No secrets
[ ] Non-root user
[ ] Production server
[ ] Health endpoint
[ ] Logs to stdout/stderr
[ ] PostgreSQL Compose
[ ] Persistent local volume
[ ] PostgreSQL healthcheck
[ ] Production image builds successfully
[ ] Railway deployment works
```

---

# 46. Regla final

> Docker debe garantizar reproducibilidad sin convertirse en complejidad innecesaria.

Para NORTE:

```text
Development
    ↓
Docker → PostgreSQL

Staging
    ↓
Docker → Django → Railway

Production
    ↓
Docker → Django → Railway
```

Mientras:

```text
Next.js
    ↓
Vercel
```

y:

```text
PostgreSQL
    ↓
Managed Provider
```

Esta separación permite mantener responsabilidades claras y facilita evolucionar la infraestructura sin acoplarla innecesariamente a un único proveedor.
