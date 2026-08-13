# NORTE — Git Workflow

Este es el documento canónico de ramas y promoción.

Cualquier otro archivo que mencione branching o pipeline debe repetir este flujo, no inventar uno paralelo. Complementa:

- `docs/03-development/pull-requests.md` — cómo abrir y revisar un PR
- `docs/03-development/team-rules.md` — reglas del equipo
- `docs/08-devops/ci-cd.md` — qué corre el CI

---

## Flujo oficial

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

No existe la rama `develop`. `staging` es la rama de integración. `main` es producción.

---

## Ramas

```text
staging     integración / ambiente de staging
main        producción
feature/*   funcionalidad nueva
fix/*       corrección
hotfix/*    incidente de producción (entra por staging, no salta a main)
refactor/*
test/*
docs/*
chore/*
ci/*
```

`staging` y `main` están protegidas. Push directo prohibido. Todo entra por Pull Request.

Un PR hacia `main` **solo** puede originarse desde `staging`.

Un PR hacia `staging` se origina desde una rama de trabajo (`feature/*`, `fix/*`, etc.).

---

## Naming

Minúsculas, inglés, guiones:

```text
feature/product-catalog
fix/cart-price-validation
hotfix/payment-webhook
docs/update-architecture
ci/add-frontend-biome
```

---

## Trabajo diario

```bash
git switch staging
git pull origin staging
git switch -c feature/product-catalog
```

Commits en Conventional Commits:

```bash
git commit -m "feat: add product catalog"
git commit -m "fix: validate product stock"
```

Si `staging` avanzó:

```bash
git fetch origin
git rebase origin/staging
git push --force-with-lease
```

Nunca `git push --force`. Nunca rebase de `staging` ni de `main`.

Publicar:

```bash
git push -u origin feature/product-catalog
```

---

## Pull Request a staging

```text
feature/* | fix/*
        ↓
       Push
        ↓
   PR → staging
        ↓
        CI
        ↓
   Code review
        ↓
      merge
```

El merge de ramas de trabajo usa **Squash and merge**.

No se fusiona un PR con CI en rojo.

Después del merge:

```bash
git switch staging
git pull origin staging
git branch -d feature/product-catalog
```

---

## Pre-commit local

Husky corre `lint-staged` en cada commit. Según el archivo staged:

```text
apps/web  .ts/.js     → Biome + ESLint
apps/web  .tsx/.jsx   → Biome + ESLint + Prettier (clases Tailwind)
apps/web  .json       → Biome
apps/api  .py         → Ruff
```

Saltarse el hook está prohibido salvo emergencia documentada.

## CI obligatorio en cada PR

```text
Branching rules
Lint frontend (Biome + ESLint mínimo)
Format check (Biome)
Typecheck
Next.js build
Ruff (Django)
Django check
Migraciones consistentes
```

Detalle en `docs/08-devops/ci-cd.md`.

---

## Staging y QA

Un merge a `staging` es candidato a desplegar el ambiente Staging.

Si QA encuentra un defecto:

```text
fix/*  →  PR staging  →  CI  →  merge
```

No se parchea el servidor de staging a mano.

---

## Promoción a producción

Cuando staging está validado:

```text
PR staging → main
        ↓
     CI passed
        ↓
      merged
        ↓
       prod
```

Ese PR de promoción debe indicar versión, cambios, migraciones, rollback y estado de QA.

No se copia código a mano de `staging` a `main`.

---

## Hotfix

Un incidente de producción **no salta** el flujo.

```text
git switch staging
git pull origin staging
git switch -c hotfix/payment-webhook
```

Después: el mismo camino `PR staging → CI → merge → PR main → CI → merge → prod`.

Si el arreglo debe basarse en lo que ya está en `main`, se crea la rama desde `main` y el PR sigue yendo a `staging` primero. Nunca `feature/*` ni `hotfix/*` directo a `main`.

---

## Releases

Tags semver cuando haya releases formales: `v1.0.0`.

---

## Seguridad

Nunca commitear `.env`, claves, tokens ni passwords. Ver `docs/08-devops/secrets-management.md`.
