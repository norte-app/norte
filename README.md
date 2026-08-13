# NORTE

> Plataforma e-commerce para la nueva etapa digital de NORTE.

NORTE es una plataforma de comercio electrónico orientada a una marca de moda y accesorios de diseño local.

El proyecto busca construir una experiencia de compra moderna, rápida y escalable, manteniendo la identidad de marca de NORTE y proporcionando una base tecnológica preparada para evolucionar junto con el negocio.

---

## ✨ Estado del proyecto

NORTE se encuentra actualmente en fase de construcción.

La primera etapa está enfocada en establecer una base técnica sólida:

- Monorepo con pnpm Workspaces.
- Orquestación con Turborepo.
- Frontend con Next.js.
- Backend con Django + Django REST Framework.
- PostgreSQL como base de datos principal.
- Docker para infraestructura local.
- uv para gestión del entorno Python.
- Automatización del onboarding de desarrolladores.
- Diagnóstico automático del entorno.
- Documentación técnica y de desarrollo.

---

## 🏗️ Arquitectura

La aplicación utiliza una arquitectura desacoplada entre frontend y backend.

```text
                         ┌─────────────────────┐
                         │       Usuario       │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │      Next.js        │
                         │    apps/web         │
                         └──────────┬──────────┘
                                    │
                              HTTP / REST
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │ Django + DRF        │
                         │     apps/api        │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │    PostgreSQL 16    │
                         │       Docker        │
                         └─────────────────────┘
```

### Componentes

| Componente             | Tecnología              |
| ---------------------- | ----------------------- |
| Frontend               | Next.js                 |
| Backend                | Django                  |
| API                    | Django REST Framework   |
| Database               | PostgreSQL 16 / Neon    |
| JavaScript runtime     | Node.js                 |
| Package manager        | pnpm                    |
| Monorepo               | pnpm Workspaces         |
| Task orchestration     | Turborepo               |
| Python package manager | uv                      |
| Infrastructure         | Docker / Docker Compose |
| Version control        | Git / GitHub            |

---

## 📁 Estructura del repositorio

```text
norte/
│
├── apps/
│   ├── web/                    # Frontend Next.js
│   └── api/                    # Backend Django
│       ├── config/
│       ├── manage.py
│       ├── pyproject.toml
│       └── uv.lock
│
├── packages/                   # Paquetes compartidos
│
├── infra/
│   └── docker/
│       └── development/
│           ├── compose.yml
│           ├── .env
│           └── .env.example
│
├── scripts/
│   ├── setup.mjs               # Configuración automática
│   └── doctor.mjs              # Diagnóstico del entorno
│
├── docs/
│   ├── 01-overview/
│   ├── 02-architecture/
│   ├── 03-development/
│   └── 08-devops/
│
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
└── README.md
```

---

## 🚀 Inicio rápido

### Requisitos

Instalar previamente:

- Node.js 22+
- pnpm 10+
- Python 3.12
- uv
- Docker
- Docker Compose
- Git

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd norte
```

### 2. Configurar el entorno

```bash
pnpm run setup
```

El proceso configura:

- Variables de entorno.
- Dependencias JavaScript.
- Entorno Python.
- Dependencias Python.
- PostgreSQL.
- Migraciones Django.
- Validaciones del backend.
- Diagnóstico final.

### 3. Verificar el entorno

```bash
pnpm run doctor
```

El resultado esperado es:

```text
✓ NORTE está listo para trabajar
```

### 4. Iniciar el proyecto

```bash
pnpm dev
```

Servicios locales:

| Servicio   | URL                   |
| ---------- | --------------------- |
| Frontend   | http://localhost:3000 |
| Backend    | http://localhost:8000 |
| PostgreSQL | localhost:5434        |

---

## 🛠️ Comandos principales

### Desarrollo

```bash
pnpm dev
```

### Build

```bash
pnpm turbo build
```

### Lint

```bash
pnpm turbo lint
```

### Typecheck

```bash
pnpm turbo typecheck
```

### Tests

```bash
pnpm turbo test
```

### Diagnóstico

```bash
pnpm run doctor
```

### Instalación de dependencias

```bash
pnpm install
```

---

## 🐍 Backend

El backend está construido utilizando Django y Django REST Framework.

Para ejecutar comandos Django:

```bash
uv --directory apps/api run python manage.py <command>
```

Ejemplo:

```bash
uv --directory apps/api run python manage.py check
```

### Migraciones

Crear migraciones:

```bash
uv --directory apps/api run python manage.py makemigrations
```

Aplicar migraciones:

```bash
uv --directory apps/api run python manage.py migrate
```

Consultar migraciones:

```bash
uv --directory apps/api run python manage.py showmigrations
```

---

## 🐘 PostgreSQL

El entorno de desarrollo utiliza PostgreSQL 16 mediante Docker.

Contenedor:

```text
norte-postgres-dev
```

Configuración local:

```text
Database: norte
User: norte
Host: localhost
Port: 5434
```

La persistencia se mantiene mediante el volumen:

```text
norte-postgres-data
```

Para detener los servicios:

```bash
docker compose -f infra/docker/development/compose.yml down
```

Para iniciar PostgreSQL:

```bash
docker compose -f infra/docker/development/compose.yml up -d
```

> No utilizar `down -v` salvo que se quiera eliminar deliberadamente la base de datos local.

---

## 🌐 Frontend

El frontend utiliza Next.js y se encuentra en:

```text
apps/web
```

Para ejecutar únicamente el frontend:

```bash
pnpm --filter web dev
```

El frontend estará disponible en:

```text
http://localhost:3000
```

---

## 🔐 Variables de entorno

Las variables sensibles se mantienen fuera del repositorio.

Plantillas:

```text
apps/api/.env.example
infra/docker/development/.env.example
```

Configuraciones locales:

```text
apps/api/.env
infra/docker/development/.env
```

Los archivos `.env` reales están excluidos mediante `.gitignore`.

Nunca subir credenciales, secretos o claves privadas al repositorio.

---

## 🧪 Calidad del código

Antes de crear un Pull Request se recomienda ejecutar:

```bash
pnpm run doctor
pnpm turbo lint
pnpm turbo typecheck
pnpm turbo build
pnpm turbo test
```

El objetivo es mantener el repositorio en un estado reproducible y verificable.

---

## 🌳 Flujo de Git

Flujo oficial (`docs/03-development/git-workflow.md`):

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

### Desarrollo de una funcionalidad

```bash
git switch staging
git pull origin staging

git switch -c feature/nombre-funcionalidad
```

Después de desarrollar:

```bash
git add .
git commit -m "feat: descripcion"
git push -u origin feature/nombre-funcionalidad
```

Abrir un Pull Request hacia `staging`. Un PR hacia `main` solo puede venir de `staging`.

---

## 📚 Documentación

La documentación técnica se encuentra en:

```text
docs/
```

### Overview

```text
docs/01-overview/
```

Contiene:

- Objetivos.
- Alcance.
- Descripción del proyecto.
- Glosario.

### Arquitectura

```text
docs/02-architecture/
```

Contiene:

- Arquitectura.
- Contexto del sistema.
- Flujo de datos.

### Desarrollo

```text
docs/03-development/
```

Contiene:

- Estándares de código.
- Desarrollo local.
- Estrategia de testing.
- Reglas del equipo.
- Pull Requests.
- Flujo de Git.

### DevOps

```text
docs/08-devops/
```

Contiene:

- Docker.
- Infraestructura.
- CI/CD.
- Deployment.
- Monitoring.
- Logging.
- Backup y recuperación.
- Gestión de secretos.
- Respuesta ante incidentes.

---

## 🎨 Identidad de marca

NORTE mantiene una identidad visual y comunicacional consistente.

### Concepto

> Diseño con actitud.

NORTE está dirigido a personas que buscan una propuesta diferente y no quieren vestirse igual que todos.

### Voz y tono

La comunicación debe ser:

- Directa.
- Cálida.
- Urbana.
- Cercana.
- Natural.
- Sin tecnicismos innecesarios.

La comunicación con clientes utiliza un trato cercano de **"tú"**.

### Paleta

| Color        | Uso               | Valor     |
| ------------ | ----------------- | --------- |
| Negro cálido | Texto / base      | `#1C1B19` |
| Off-white    | Fondo principal   | `#F3EFE7` |
| Mostaza      | Acento principal  | `#C77D2E` |
| Verde bosque | Acento secundario | `#33402F` |
| Gris piedra  | Bordes / neutros  | `#D8D2C4` |

---

## 🎯 Objetivos técnicos

La plataforma está siendo construida con los siguientes principios:

- Código mantenible.
- Separación clara de responsabilidades.
- Seguridad desde el diseño.
- SEO y rendimiento.
- Experiencia mobile-first.
- APIs desacopladas.
- Automatización del desarrollo.
- Observabilidad.
- Escalabilidad progresiva.
- Documentación como parte del producto.

Se prioriza el pragmatismo: la arquitectura debe resolver las necesidades actuales sin introducir complejidad innecesaria.

---

## 📈 Evolución del proyecto

El desarrollo se plantea de forma incremental:

```text
Fundación técnica
       ↓
Catálogo
       ↓
Productos
       ↓
Carrito
       ↓
Checkout
       ↓
Pagos
       ↓
Pedidos
       ↓
Clientes
       ↓
Administración
       ↓
Analytics
       ↓
Optimización y escalabilidad
```

Cada etapa debe mantener el sistema funcional y desplegable.

---

## 🤝 Contribución

Antes de comenzar una nueva tarea:

1. Actualizar `staging`.
2. Crear una rama de trabajo (`feature/*` o `fix/*`).
3. Implementar la funcionalidad.
4. Ejecutar las validaciones.
5. Abrir un Pull Request hacia `staging`.
6. Resolver las revisiones y esperar CI en verde.
7. La promoción a producción es un PR de `staging` hacia `main`.

Consultar:

```text
docs/03-development/
```

para las reglas específicas del equipo.

---

## 📄 Licencia

Proyecto privado de NORTE.

Todos los derechos reservados.
