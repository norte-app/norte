# NORTE — Local Development

## 1. Propósito

Este documento define el procedimiento oficial para preparar y ejecutar NORTE en un entorno local.

El objetivo es que cualquier integrante del equipo pueda pasar de:

```text
Repositorio limpio
```

a:

```text
NORTE funcionando localmente
```

siguiendo un proceso reproducible.

Este documento asume:

- Windows, macOS o Linux.
- Git.
- Docker.
- Node.js.
- pnpm.
- Python.
- PostgreSQL mediante Docker.
- Monorepo con Turborepo.

---

# 2. Arquitectura local

El entorno local tendrá conceptualmente:

```text
                    LOCALHOST
                       │
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
      Next.js                    Django
       :3000                     :8000
          │                         │
          └────────────┬────────────┘
                       │
                       ▼
                  PostgreSQL
                     :5432
```

Servicios externos como Cloudinary, pagos, envíos y correo podrán utilizar sandbox, mocks o configuraciones de desarrollo según corresponda.

---

# 3. Requisitos previos

Cada desarrollador deberá disponer de:

```text
Git
Node.js
Corepack
pnpm
Python
Docker
Docker Compose
```

Versiones exactas:

```text
Node.js → definida por package.json / .nvmrc
pnpm    → definida por packageManager
Python  → definida por .python-version
Docker  → versión estable soportada
```

Las versiones oficiales deberán mantenerse documentadas en el repositorio para evitar diferencias entre desarrolladores.

---

# 4. Clonar el repositorio

```bash
git clone <REPOSITORY_URL>
cd norte
```

Después:

```bash
git status
```

Verificar que el repositorio esté limpio.

---

# 5. Configurar Node.js

El proyecto utilizará la versión de Node.js definida oficialmente por el equipo.

Comprobar:

```bash
node --version
```

y:

```bash
corepack --version
```

Activar Corepack cuando corresponda:

```bash
corepack enable
```

La versión de pnpm deberá coincidir con la definida en:

```text
package.json
```

Ejemplo:

```json
{
  "packageManager": "pnpm@10.x.x"
}
```

---

# 6. Configurar pnpm

Verificar:

```bash
pnpm --version
```

Instalar dependencias:

```bash
pnpm install
```

No utilizar:

```text
npm install
yarn install
```

para instalar dependencias del monorepo.

El lockfile oficial será:

```text
pnpm-lock.yaml
```

---

# 7. Estructura local del monorepo

La estructura esperada será:

```text
norte/
│
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│
├── docs/
│
├── .github/
│
├── docker/
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── pnpm-lock.yaml
└── README.md
```

La estructura podrá crecer conforme aparezcan nuevos packages.

---

# 8. Variables de entorno

Las variables de entorno deberán gestionarse por ambiente.

Conceptualmente:

```text
Development
Staging
Production
```

Nunca se deberán commitear secretos reales.

---

# 9. `.env.example`

El repositorio deberá incluir archivos de ejemplo.

Frontend:

```text
apps/web/.env.example
```

Backend:

```text
apps/api/.env.example
```

Estos archivos deberán contener únicamente nombres de variables.

Ejemplo:

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
```

Backend:

```env
DJANGO_SECRET_KEY=
DATABASE_URL=
CLOUDINARY_URL=
PAYMENT_PROVIDER_KEY=
EMAIL_PROVIDER_KEY=
```

Los valores reales se configurarán localmente.

---

# 10. Archivos `.env`

Los archivos reales deberán estar ignorados por Git.

Ejemplo:

```text
.env
.env.local
.env.development.local
.env.production.local
```

Verificar:

```bash
git status
```

Los secretos no deben aparecer como archivos pendientes de commit.

---

# 11. Docker

Docker será utilizado principalmente para proporcionar servicios de infraestructura locales.

Inicialmente:

```text
PostgreSQL
```

podrá ejecutarse mediante Docker Compose.

Arquitectura:

```text
Next.js
  │
  ▼
Django
  │
  ▼
PostgreSQL Container
```

---

# 12. Docker Compose

Se recomienda mantener una configuración de desarrollo:

```text
docker-compose.yml
```

o:

```text
docker-compose.dev.yml
```

Ejemplo conceptual:

```yaml
services:
  postgres:
    image: postgres
    ports:
      - "5432:5432"
```

La configuración definitiva deberá fijar versiones explícitas.

No utilizar:

```yaml
image: postgres:latest
```

en infraestructura reproducible.

Preferir una versión concreta:

```yaml
image: postgres:17
```

o la versión oficialmente definida por el proyecto.

---

# 13. Iniciar infraestructura

Para levantar PostgreSQL:

```bash
docker compose up -d
```

Verificar:

```bash
docker compose ps
```

Debe aparecer el contenedor correspondiente.

---

# 14. Detener infraestructura

```bash
docker compose down
```

Para eliminar también volúmenes locales:

```bash
docker compose down -v
```

⚠️ `-v` elimina los datos locales de PostgreSQL.

No utilizarlo si existen datos locales que se quieran conservar.

---

# 15. Django

El backend se encontrará en:

```text
apps/api/
```

Entrar:

```bash
cd apps/api
```

---

# 16. Entorno virtual Python

El backend deberá utilizar un entorno virtual local.

Ejemplo:

```bash
python -m venv .venv
```

Activación en Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Linux/macOS:

```bash
source .venv/bin/activate
```

Verificar:

```bash
python --version
```

---

# 17. Dependencias Python

Instalar las dependencias definidas por el proyecto.

Si se utiliza `requirements.txt`:

```bash
pip install -r requirements.txt
```

Si se utiliza `pyproject.toml`:

```bash
pip install -e .
```

La estrategia definitiva de gestión de dependencias Python deberá quedar centralizada en el backend.

---

# 18. Configurar Django

Crear el archivo local correspondiente a:

```text
apps/api/.env
```

Ejemplo conceptual:

```env
DEBUG=True
SECRET_KEY=local-development-secret
DATABASE_URL=postgresql://norte:norte@localhost:5432/norte
```

Nunca utilizar valores de producción.

---

# 19. Verificación Django

Desde:

```text
apps/api/
```

ejecutar:

```bash
python manage.py check
```

El resultado esperado:

```text
System check identified no issues
```

---

# 20. Migraciones

Aplicar migraciones:

```bash
python manage.py migrate
```

Verificar migraciones:

```bash
python manage.py showmigrations
```

No modificar manualmente las tablas para solucionar errores de desarrollo.

---

# 21. Crear superadmin local

Crear el usuario administrativo:

```bash
python manage.py createsuperuser
```

Este usuario será únicamente para desarrollo local.

No utilizar credenciales reales de producción.

---

# 22. Django Admin

Una vez iniciado Django:

```text
http://localhost:8000/admin/
```

El administrador podrá utilizar esta interfaz durante desarrollo cuando sea necesario.

El panel principal de NORTE seguirá siendo el Admin Panel desarrollado en Next.js.

---

# 23. Ejecutar Django

Desde:

```text
apps/api/
```

ejecutar:

```bash
python manage.py runserver
```

Backend:

```text
http://localhost:8000
```

API:

```text
http://localhost:8000/api/v1/
```

---

# 24. Next.js

El frontend se encontrará en:

```text
apps/web/
```

Las dependencias se instalarán desde la raíz del monorepo:

```bash
pnpm install
```

---

# 25. Ejecutar frontend

Desde la raíz:

```bash
pnpm --filter web dev
```

o mediante el script oficial del monorepo:

```bash
pnpm dev
```

Frontend:

```text
http://localhost:3000
```

---

# 26. Ejecutar todo el stack

La experiencia de desarrollo deberá permitir iniciar las aplicaciones de forma sencilla.

Objetivo:

```bash
pnpm dev
```

Resultado:

```text
Next.js
   ↓
localhost:3000

Django
   ↓
localhost:8000

PostgreSQL
   ↓
localhost:5432
```

La implementación exacta dependerá de cómo se configure Turborepo y la orquestación local.

---

# 27. Turborepo

Las tareas comunes deberán ejecutarse desde la raíz.

Ejemplo:

```bash
pnpm turbo dev
pnpm turbo build
pnpm turbo lint
pnpm turbo test
```

El objetivo es que los desarrolladores no necesiten memorizar comandos distintos para cada workspace cuando exista una tarea común.

---

# 28. Ejecutar por workspace

Cuando sea necesario trabajar únicamente en frontend:

```bash
pnpm --filter web dev
```

Para ejecutar una tarea específica:

```bash
pnpm --filter web lint
```

Para backend, los comandos Python se ejecutarán desde:

```text
apps/api/
```

---

# 29. Verificación del entorno

Después de configurar el proyecto:

```bash
pnpm lint
pnpm test
pnpm build
```

Backend:

```bash
python manage.py check
python manage.py test
```

El objetivo es verificar que el entorno local sea funcional antes de comenzar una tarea.

---

# 30. Flujo recomendado para comenzar una tarea

```text
Clone
  ↓
Install
  ↓
Start Docker
  ↓
Configure .env
  ↓
Run migrations
  ↓
Start Backend
  ↓
Start Frontend
  ↓
Run Tests
  ↓
Create Branch
  ↓
Development
```

No comenzar una funcionalidad sobre un entorno que no puede ejecutar correctamente la base del proyecto.

---

# 31. Crear una nueva feature

Desde la raíz:

```bash
git switch develop
git pull origin develop
```

Después:

```bash
git switch -c feature/product-catalog
```

---

# 32. Desarrollo diario

Antes de comenzar:

```bash
git status
git pull
```

Cuando `develop` haya avanzado significativamente:

```bash
git fetch origin
git rebase origin/develop
```

Después continuar con el desarrollo.

---

# 33. Tests locales

Antes del Pull Request:

```bash
pnpm lint
pnpm test
pnpm build
```

Backend:

```bash
python manage.py check
python manage.py test
```

El desarrollador deberá ejecutar las pruebas relevantes de su cambio.

---

# 34. Health Checks

El backend deberá disponer de un endpoint de health check.

Conceptualmente:

```text
GET /health/
```

Debe permitir determinar si el servicio está operativo.

Cuando sea necesario se podrá separar:

```text
/health/live
/health/ready
```

para distinguir disponibilidad del proceso y disponibilidad de dependencias.

---

# 35. Base de datos local

La base local deberá utilizar PostgreSQL.

Ejemplo:

```text
Host: localhost
Port: 5432
Database: norte
User: norte
```

Los valores definitivos deberán mantenerse en la configuración oficial del proyecto.

---

# 36. Datos de desarrollo

Se recomienda implementar posteriormente comandos de seed.

Ejemplo:

```bash
python manage.py seed
```

o comandos específicos:

```bash
python manage.py seed_catalog
python manage.py seed_admin
```

Los datos de desarrollo deberán ser ficticios.

Nunca cargar datos reales de clientes en el entorno local.

---

# 37. Reset de base de datos

En desarrollo podrá existir un procedimiento documentado para reconstruir la base:

```text
Stop services
   ↓
Remove local DB
   ↓
Create DB
   ↓
Migrate
   ↓
Seed
```

No se deberá utilizar este procedimiento sobre staging o production.

---

# 38. Cloudinary en desarrollo

Cloudinary deberá utilizar un entorno o configuración apropiada para desarrollo.

No mezclar accidentalmente:

```text
Development Assets
Production Assets
```

cuando la configuración del proveedor permita separarlos.

---

# 39. Pagos en desarrollo

La pasarela de pagos deberá utilizar sandbox/test mode.

Nunca:

```text
Development
    ↓
Production Payment Credentials
```

Siempre:

```text
Development
    ↓
Payment Sandbox
```

---

# 40. Envíos en desarrollo

Cuando exista un proveedor de envíos, se deberá utilizar sandbox, mocks o adapters de prueba cuando estén disponibles.

No generar envíos reales durante desarrollo.

---

# 41. Email en desarrollo

Los correos de desarrollo deberán utilizar un proveedor o mecanismo de testing.

Nunca enviar accidentalmente:

```text
Development
   ↓
Real Customer
```

Se recomienda utilizar destinatarios controlados o un email sink de desarrollo.

---

# 42. CORS local

El backend deberá permitir únicamente los orígenes locales necesarios.

Ejemplo:

```text
http://localhost:3000
```

No utilizar:

```text
CORS_ALLOW_ALL_ORIGINS=True
```

como configuración permanente.

---

# 43. Cookies y sesiones locales

Como la autenticación administrativa utiliza Django Sessions, el entorno local deberá configurarse correctamente para:

```text
Next.js
   ↓
Django
   ↓
Session Cookie
```

Se deberá probar el flujo real de:

```text
Login
   ↓
Session
   ↓
Authenticated Request
   ↓
Logout
```

La configuración de cookies deberá diferenciarse correctamente entre local, staging y producción.

---

# 44. Debugging

Los desarrolladores deberán utilizar herramientas apropiadas:

Frontend:

```text
Browser DevTools
React DevTools
Next.js logs
```

Backend:

```text
Django logs
Debugger
PostgreSQL logs
```

Infraestructura:

```text
Docker logs
Railway logs
Vercel logs
```

No depender únicamente de `print()` para diagnosticar problemas.

---

# 45. Logs locales

Los logs deberán ser suficientemente informativos para diagnosticar problemas.

Evitar imprimir:

```text
password
token
secret
payment credentials
```

---

# 46. Problemas frecuentes

## PostgreSQL no inicia

Comprobar:

```bash
docker compose ps
docker compose logs postgres
```

## Puerto ocupado

Verificar qué proceso está utilizando:

```text
3000
8000
5432
```

## Migraciones fallan

Ejecutar:

```bash
python manage.py showmigrations
python manage.py check
```

No eliminar migraciones existentes sin entender el impacto.

## Frontend no conecta con backend

Verificar:

```text
API URL
CORS
Cookies
Django running
Network request
```

---

# 47. Limpieza

Si existen problemas de dependencias:

```bash
pnpm install
```

No eliminar indiscriminadamente:

```text
pnpm-lock.yaml
```

Si se modifica el lockfile sin necesidad, puede generar cambios innecesarios para todo el equipo.

---

# 48. Actualización de dependencias

Las dependencias deberán actualizarse mediante Pull Request.

Proceso:

```text
Update dependency
   ↓
Install
   ↓
Tests
   ↓
Build
   ↓
Review
   ↓
Merge
```

No actualizar múltiples dependencias críticas sin entender el impacto.

---

# 49. Docker cleanup

Para limpiar contenedores locales:

```bash
docker compose down
```

Para eliminar también los volúmenes:

```bash
docker compose down -v
```

Utilizar `-v` únicamente cuando sea intencional eliminar la base local.

---

# 50. Definition of Local Ready

Un desarrollador está listo para comenzar una tarea cuando:

```text
✓ Repository cloned
✓ Correct Node version
✓ Correct pnpm version
✓ Python environment ready
✓ Docker running
✓ PostgreSQL running
✓ Environment variables configured
✓ Django migrations applied
✓ Backend starts
✓ Frontend starts
✓ Tests pass
✓ Build passes
```

---

# 51. Flujo completo de onboarding

```text
                 NEW DEVELOPER
                       │
                       ▼
                 Clone Repository
                       │
                       ▼
                 Install Tooling
                       │
                       ▼
                    pnpm
                       │
                       ▼
                   Python
                       │
                       ▼
                    Docker
                       │
                       ▼
                Configure .env
                       │
                       ▼
                Start PostgreSQL
                       │
                       ▼
                  Django Setup
                       │
                       ▼
                  Run Migrations
                       │
                       ▼
                 Create Admin
                       │
                       ▼
                 Start Backend
                       │
                       ▼
                 Start Frontend
                       │
                       ▼
                 Run Test Suite
                       │
                       ▼
                 Environment Ready
```

---

# 52. Regla final

> Un nuevo integrante debe poder preparar el entorno local sin depender de instrucciones privadas de otro desarrollador.

Si un paso importante no está documentado, el equipo deberá considerar mejorar esta documentación.

El objetivo es que el entorno local sea:

```text
Reproducible
+
Predecible
+
Seguro
+
Automatizable
```
