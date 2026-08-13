# Desarrollo local

## 1. Requisitos

Para trabajar con NORTE se requieren:

- Node.js 22+
- pnpm 10+
- Python 3.12
- uv
- Docker
- Docker Compose
- Git

Las versiones exactas utilizadas durante el desarrollo pueden consultarse mediante:

```powershell
node --version
pnpm --version
python --version
uv --version
docker --version
docker compose version
```

---

## 2. Arquitectura del entorno local

NORTE utiliza un monorepo basado en pnpm workspaces y Turborepo.

```text
norte/
├── apps/
│   ├── web/                 # Next.js
│   └── api/                 # Django + DRF
├── packages/                # Paquetes compartidos
├── infra/
│   └── docker/
│       └── development/
│           ├── compose.yml
│           ├── .env
│           └── .env.example
├── scripts/
│   ├── setup.mjs
│   └── doctor.mjs
└── docs/
```

### Servicios locales

| Servicio | Tecnología    | Puerto |
| -------- | ------------- | -----: |
| Frontend | Next.js       |   3000 |
| Backend  | Django        |   8000 |
| Database | PostgreSQL 16 |   5434 |

PostgreSQL utiliza el puerto `5434` en el host para evitar conflictos con instalaciones locales de PostgreSQL que normalmente utilizan `5432`.

Dentro del contenedor PostgreSQL continúa utilizando el puerto estándar `5432`.

---

## 3. Instalación inicial

Después de clonar el repositorio:

```powershell
git clone <repository-url>
cd norte
```

El onboarding recomendado se realiza mediante:

```powershell
pnpm run setup
```

El script automatiza:

1. Verificación de herramientas.
2. Configuración de variables de entorno.
3. Instalación de dependencias JavaScript.
4. Sincronización de dependencias Python.
5. Inicio de PostgreSQL mediante Docker Compose.
6. Espera hasta que PostgreSQL esté saludable.
7. Ejecución de migraciones Django.
8. Verificación de Django.
9. Ejecución del diagnóstico del entorno.

El proceso es idempotente y puede ejecutarse varias veces.

---

## 4. Variables de entorno

NORTE utiliza archivos `.env` locales que no deben subirse al repositorio.

### API

```text
apps/api/.env
```

Plantilla:

```text
apps/api/.env.example
```

### Docker

```text
infra/docker/development/.env
```

Plantilla:

```text
infra/docker/development/.env.example
```

El `setup` crea los archivos `.env` desde sus respectivas plantillas únicamente si todavía no existen.

Nunca sobrescribe una configuración local existente.

---

## 5. Desarrollo diario

Una vez completado el setup:

```powershell
pnpm dev
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:8000
```

---

## 6. Dependencias JavaScript

Instalar todas las dependencias del monorepo:

```powershell
pnpm install
```

Agregar una dependencia al frontend:

```powershell
pnpm --filter web add <package>
```

Agregar una dependencia de desarrollo:

```powershell
pnpm --filter web add <package> -D
```

No utilizar `npm install` dentro del monorepo.

---

## 7. Dependencias Python

El backend utiliza `uv`.

Sincronizar dependencias:

```powershell
uv --directory apps/api sync
```

Agregar una dependencia:

```powershell
uv --directory apps/api add <package>
```

Agregar una dependencia de desarrollo:

```powershell
uv --directory apps/api add --dev <package>
```

Ejecutar comandos Django:

```powershell
uv --directory apps/api run python manage.py <command>
```

---

## 8. PostgreSQL

PostgreSQL de desarrollo se ejecuta mediante:

```text
infra/docker/development/compose.yml
```

Iniciar:

```powershell
docker compose -f infra/docker/development/compose.yml up -d
```

Verificar:

```powershell
docker ps
```

El contenedor utilizado por NORTE es:

```text
norte-postgres-dev
```

Verificar su estado:

```powershell
docker inspect --format "{{.State.Health.Status}}" norte-postgres-dev
```

Debe devolver:

```text
healthy
```

### Detener PostgreSQL

```powershell
docker compose -f infra/docker/development/compose.yml down
```

No utilizar `-v` salvo que se quiera eliminar deliberadamente el volumen de datos.

### Datos de desarrollo

```text
Database: norte
User: norte
Host: localhost
Port: 5434
```

---

## 9. Migraciones Django

Crear migraciones después de modificar modelos:

```powershell
uv --directory apps/api run python manage.py makemigrations
```

Aplicar migraciones:

```powershell
uv --directory apps/api run python manage.py migrate
```

Consultar migraciones:

```powershell
uv --directory apps/api run python manage.py showmigrations
```

Las migraciones deben formar parte del control de versiones.

No eliminar migraciones existentes para resolver problemas locales sin analizar primero el impacto.

---

## 10. Calidad y validaciones

El pre-commit (Husky + lint-staged) se instala con `pnpm install`. Cada commit formatea y lintea solo los archivos tocados.

Validación completa:

```bash
pnpm lint
pnpm typecheck
pnpm --filter web build
```

Lint del monorepo:

```text
Biome            frontend (formato, TS, React, a11y, security, imports, JSON)
ESLint mínimo    JSDoc + promise/param-names
Ruff             backend
```

Typecheck:

```bash
pnpm --filter web typecheck
```

Django check:

```bash
uv --directory apps/api run python manage.py check
```

---

## 11. Diagnóstico del entorno

Para verificar que el entorno local está correctamente configurado:

```powershell
pnpm run doctor
```

El Doctor verifica:

- Node.js
- pnpm
- Python
- uv
- Docker
- Docker Compose
- archivos principales
- variables de entorno
- `node_modules`
- entorno virtual Python
- contenedor PostgreSQL
- estado `healthy` de PostgreSQL
- puerto PostgreSQL
- Django check
- estado de las migraciones

Un entorno correctamente configurado debe terminar con:

```text
✓ NORTE está listo para trabajar
```

---

## 12. Flujo de onboarding

```text
Clone repo
    ↓
pnpm run setup
    ↓
Dependencias JS/Python
    ↓
PostgreSQL + Docker
    ↓
Django migrations
    ↓
Doctor
    ↓
pnpm dev
```

El objetivo es que un desarrollador nuevo pueda pasar de un repositorio recién clonado a un entorno funcional utilizando únicamente:

```powershell
pnpm run setup
pnpm dev
```

---

## 13. Solución de problemas

### PostgreSQL no está healthy

Ejecutar:

```powershell
docker ps
```

y:

```powershell
docker logs norte-postgres-dev
```

También puede ejecutarse:

```powershell
pnpm run doctor
```

No eliminar el volumen de PostgreSQL como primera medida.

### Django no puede conectarse a PostgreSQL

Verificar:

```powershell
pnpm run doctor
```

y:

```powershell
docker inspect --format "{{.State.Health.Status}}" norte-postgres-dev
```

Comprobar que el entorno utiliza:

```text
localhost:5434
```

### Dependencias Python incorrectas

```powershell
uv --directory apps/api sync
```

### Dependencias JavaScript incorrectas

```powershell
pnpm install
```

### El entorno sigue presentando problemas

Ejecutar:

```powershell
pnpm run doctor
```

El Doctor es el primer punto de diagnóstico antes de modificar infraestructura o dependencias.

---

## 14. Regla importante sobre datos locales

El entorno de desarrollo utiliza un volumen Docker persistente:

```text
norte-postgres-data
```

Por esta razón:

```powershell
docker compose down
```

detiene los servicios pero conserva los datos.

En cambio:

```powershell
docker compose down -v
```

elimina los volúmenes y puede provocar pérdida de los datos locales.

Utilizar `down -v` únicamente de forma deliberada cuando sea necesario reinicializar completamente la base de datos de desarrollo.
